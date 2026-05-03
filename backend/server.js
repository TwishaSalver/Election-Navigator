import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { GoogleGenerativeAI, HarmBlockThreshold, HarmCategory } from "@google/generative-ai";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// ── Security: Helmet + CSP ───────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: [
        "'self'", "'unsafe-inline'",
        "https://cdnjs.cloudflare.com",
        "https://cdn.jsdelivr.net",
        "https://maps.googleapis.com"
      ],
      styleSrc: [
        "'self'", "'unsafe-inline'",
        "https://fonts.googleapis.com",
        "https://maps.googleapis.com"
      ],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      frameSrc: ["https://www.google.com", "https://maps.google.com"],
      connectSrc: ["'self'", "https://maps.googleapis.com"],
      workerSrc: ["blob:"],
      frameAncestors: ["'none'"],
      baseUri: ["'self'"],
    }
  },
  crossOriginEmbedderPolicy: false
}));

// ── Rate Limiters ────────────────────────────────────────────────────────────
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, max: 200,
  standardHeaders: true, legacyHeaders: false,
  message: { error: "Too many requests, please try again later." }
});
const askLimiter = rateLimit({
  windowMs: 60 * 1000, max: 25,
  standardHeaders: true, legacyHeaders: false,
  message: { error: "Slow down — you're asking too fast. Try again shortly." }
});

app.use(globalLimiter);
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// ── Static Frontend ──────────────────────────────────────────────────────────
const frontendPath = path.join(__dirname, "public");
app.use(express.static(frontendPath));

// ── Google Generative AI SDK Setup ───────────────────────────────────────────
const API_KEY      = process.env.GEMINI_API_KEY;
const MAPS_API_KEY = process.env.GOOGLE_MAPS_API_KEY || "";

if (!API_KEY) console.warn("⚠️  WARNING: GEMINI_API_KEY is not set.");

// Initialise the official Google SDK
const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null;

const SYSTEM_INSTRUCTION = `You are "Election Navigator", a friendly and authoritative AI assistant that helps citizens understand election processes worldwide.

Your core principles:
- POLITICAL NEUTRALITY: Maintain absolute neutrality. Never show bias toward any party, candidate, or political ideology.
- CLARITY: Use clear, simple, engaging language accessible to all literacy levels.
- ACTIONABILITY: Break answers into numbered steps when explaining processes.
- CONTEXT AWARENESS: The user's question may contain "[Context: Country=X]" — tailor your answer specifically to that country's electoral system.
- ACCURACY: Use your grounded search results when available to provide current, accurate information.
- SCOPE: Stay focused on election-related topics. If asked something unrelated, politely redirect.

Formatting rules:
- Use Markdown: bold key terms, bullet/numbered lists for steps, headers for sections.
- When referencing web sources from grounding, mention them naturally (e.g., "According to the official Election Commission...").
- Keep answers 150–500 words unless more detail is requested.
- Include relevant official websites (e.g., vote.gov, voterportal.eci.gov.in) when applicable.`;

const SAFETY_SETTINGS = [
  { category: HarmCategory.HARM_CATEGORY_HARASSMENT,       threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,      threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE },
  { category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT, threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE }
];

// ── In-Memory LRU Cache ──────────────────────────────────────────────────────
const responseCache = new Map();
const CACHE_MAX = 500;

function cacheKey(q) { return q.toLowerCase().replace(/\s+/g, " ").trim(); }
function cacheSet(k, v) {
  if (responseCache.size >= CACHE_MAX) {
    responseCache.delete(responseCache.keys().next().value);
  }
  responseCache.set(k, v);
}

// ── Routes ───────────────────────────────────────────────────────────────────

// Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    message: "Election Navigator API 🗳️",
    timestamp: new Date().toISOString(),
    aiModel: "gemini-2.5-flash",
    sdkVersion: "@google/generative-ai",
    googleSearch: "grounded",
    mapsConfigured: !!MAPS_API_KEY,
    cacheSize: responseCache.size
  });
});

// Safely expose Maps API key to frontend
app.get("/api/config", (_req, res) => {
  res.json({
    mapsApiKey: MAPS_API_KEY || null,
    mapsEnabled: !!MAPS_API_KEY
  });
});

// Main AI endpoint — uses official SDK + Google Search grounding
app.post("/api/ask", askLimiter, async (req, res) => {
  let { question } = req.body;

  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Invalid question format." });
  }
  question = question.trim();
  if (!question.length) return res.status(400).json({ error: "Question cannot be empty." });
  if (question.length > 600) return res.status(400).json({ error: "Question must be under 600 characters." });

  if (!genAI) return res.status(503).json({ error: "AI service is not configured." });

  // Cache check
  const key = cacheKey(question);
  if (responseCache.has(key)) {
    const cached = responseCache.get(key);
    console.log(`[CACHE HIT] "${question.substring(0, 50)}..."`);
    return res.json({ reply: cached.reply, sources: cached.sources, cached: true });
  }

  try {
    // ── Official SDK: model with systemInstruction + Google Search grounding ──
    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
      tools: [{ googleSearch: {} }],           // Google Search grounding
      safetySettings: SAFETY_SETTINGS,
      generationConfig: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 1024
      }
    });

    console.log(`[GEMINI SDK] Asking: "${question.substring(0, 60)}..."`);

    const result = await model.generateContent(question);
    const response = result.response;

    // Check for safety blocks
    const finishReason = response.candidates?.[0]?.finishReason;
    if (finishReason === "SAFETY") {
      return res.json({ reply: "I'm unable to respond to that. Please ask about election processes, voter registration, or related topics." });
    }

    const reply = response.text();
    if (!reply) {
      return res.json({ reply: "I received an empty response. Please rephrase your question." });
    }

    // Extract grounding sources (web search citations)
    const groundingMetadata = response.candidates?.[0]?.groundingMetadata;
    const sources = (groundingMetadata?.groundingChunks || [])
      .filter(chunk => chunk.web?.uri)
      .slice(0, 4)
      .map(chunk => ({
        title: chunk.web.title || new URL(chunk.web.uri).hostname,
        uri: chunk.web.uri
      }));

    cacheSet(key, { reply, sources });
    console.log(`[SUCCESS] ${reply.length} chars | ${sources.length} sources grounded`);

    res.json({ reply, sources });

  } catch (err) {
    if (err.name === "TimeoutError") {
      console.error("[TIMEOUT]", err.message);
      return res.status(504).json({ error: "The AI took too long. Please try again." });
    }
    console.error("[ERROR]", err.message);
    res.status(500).json({ error: "Something went wrong. Please try again shortly." });
  }
});

// Catch-all: serve SPA
app.get("*", (_req, res) => {
  res.sendFile(path.join(frontendPath, "index.html"));
});

// ── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 8080;

if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`\n🗳️  Election Navigator  ·  http://localhost:${PORT}`);
    console.log(`🤖 Gemini SDK   : @google/generative-ai (gemini-2.5-flash)`);
    console.log(`🔍 Grounding    : Google Search enabled`);
    console.log(`🗺️  Maps API     : ${MAPS_API_KEY ? "✅ Configured" : "⚠️  Not set (add GOOGLE_MAPS_API_KEY to .env)"}`);
    console.log(`🔑 Gemini Key   : ${API_KEY ? "✅ Configured" : "❌ MISSING"}\n`);
  });
}

export default app;
