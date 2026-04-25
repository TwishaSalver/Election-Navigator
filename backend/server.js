import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Initialize environment variables
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());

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

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "Election Assistant API is running 🚀" });
});

app.post("/api/ask", async (req, res) => {
  const { question } = req.body;

  // 1. Log the incoming request body
  console.log("Incoming Request Body:", JSON.stringify(req.body));

  if (!question) {
    return res.status(400).json({ error: "Question is required" });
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

    console.log("Calling Gemini API at:", url);

    // 5. Ensure fetch works (using native fetch in Node 24)
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(requestBody)
    });

    const data = await response.json();

    // 1. Log the full Gemini API response
    console.log("Full Gemini API Response:", JSON.stringify(data, null, 2));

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

    res.json({ reply: part.text });

  } catch (error) {
    // 1. Log detailed error messages
    console.error("DEBUG ERROR:", error.message);
    console.error("FULL ERROR STACK:", error.stack);

    // 6. Improve error handling: Return actual error message
    res.status(500).json({ error: error.message || "Internal Server Error" });
  }
});

// Catch-all route to serve index.html for SPA routing
app.get("*", (req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Frontend served from: ${frontendPath}`);
});
