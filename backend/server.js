import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

// Initialize environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Security: Helmet for HTTP headers
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:"]
    }
  }
}));

// Security: Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: { error: "Too many requests, please try again later." }
});

app.use(cors());
app.use(express.json({ limit: "10kb" })); // Security: Limit payload size

// Serve frontend
const frontendPath = path.join(__dirname, "public");
app.use(express.static(frontendPath));

const PORT = process.env.PORT || 8080;
const API_KEY = process.env.GEMINI_API_KEY;

// 2. Verify environment variable
console.log("DEBUG: GEMINI_API_KEY is", API_KEY ? "DEFINED" : "UNDEFINED");
if (!API_KEY) {
  console.warn("WARNING: GEMINI_API_KEY is not set in environment variables.");
}

// System instructions for the AI
const systemInstruction = `You are an assistant that helps users understand the election process, timelines, and steps in an interactive and easy-to-follow way.

Rules:
- Use clear, simple, and engaging language.
- Always break answers into actionable steps.
- Include election timelines if relevant to the query.
- Mention required documents (e.g., ID cards, registration forms) if applicable.
- Maintain absolute political neutrality. Do NOT show bias toward any party or candidate.
- Keep answers concise but comprehensive.
- Format your response beautifully using Markdown. Use bolding, lists, and headers to make it readable.
- If asked something outside of election processes, politely guide the user back to election-related topics.`;

// Efficiency: Simple In-Memory Cache
const responseCache = new Map();

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "Election Assistant API is running 🚀" });
});

app.post("/api/ask", apiLimiter, async (req, res) => {
  let { question } = req.body;

  // 1. Log the incoming request body
  console.log("Incoming Request Body:", JSON.stringify(req.body));

  // Security: Input Validation
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Invalid question format" });
  }

  question = question.trim();
  if (question.length === 0 || question.length > 500) {
    return res.status(400).json({ error: "Question must be between 1 and 500 characters" });
  }

  // Efficiency: Check Cache
  const cacheKey = question.toLowerCase();
  if (responseCache.has(cacheKey)) {
    console.log("Serving from cache for:", question);
    return res.json({ reply: responseCache.get(cacheKey) });
  }

  try {
    // 3. Fix Gemini API call
    const modelName = "gemini-2.5-flash";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${API_KEY}`;

    const requestBody = {
      contents: [
        {
          parts: [
            { text: `System Instruction: ${systemInstruction}\n\nUser Question: ${question}` }
          ]
        }
      ]
    };

    console.log("Calling Gemini API at:", url.split('?')[0]); // Log without API key

    // 5. Ensure fetch works (using native fetch in Node 24)
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`Gemini API error: ${data.error?.message || response.statusText}`);
    }

    // 4. Fix response parsing safely
    const candidates = data.candidates;
    if (!candidates || candidates.length === 0) {
      return res.json({ reply: "I'm sorry, I couldn't generate a response at this moment." });
    }

    const part = candidates[0].content?.parts?.[0];
    if (!part || !part.text) {
      return res.json({ reply: "I received an empty response from the AI. Please try rephrasing your question." });
    }

    // Efficiency: Save to Cache
    responseCache.set(cacheKey, part.text);
    // Cleanup cache if it grows too large
    if (responseCache.size > 1000) {
      const firstKey = responseCache.keys().next().value;
      responseCache.delete(firstKey);
    }

    res.json({ reply: part.text });

  } catch (error) {
    // 1. Log detailed error messages
    console.error("DEBUG ERROR:", error.message);
    
    // 6. Improve error handling: Return actual error message
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// Catch-all route to serve index.html for SPA routing
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Frontend served from: ${frontendPath}`);
  });
}

export default app;
