# 🗳️ Election Navigator AI

An interactive, AI-powered assistant that helps users understand the **election processes across multiple countries** (USA, India, UK, Canada, Australia) in a simple, step-by-step way — powered by **Google Gemini**, **Google Search Grounding**, and **Google Maps Platform**.

---

## 🚀 Problem

Many first-time voters are confused about:
* How to register to vote
* What documents are required
* What happens on election day
* Where their polling station is located
* Election timelines and deadlines

This leads to low participation and misinformation.

---

## 💡 Solution

Election Navigator AI provides:
* 🧠 **AI-powered answers** using Google Gemini with live Google Search grounding
* 📅 **Interactive timelines** for 5 major democracies
* 🗺️ **Polling station finder** powered by Google Maps Platform
* 📄 Document requirements and procedural details
* 📊 **Progress tracking** to guide users through each election stage

Users can ask questions like:
> "How do I vote?"
> "What documents are needed in Australia?"
> "What are the upcoming election dates?"

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | HTML5, CSS3, Vanilla JavaScript |
| **Backend** | Node.js, Express.js (ES Modules) |
| **AI Engine** | Google Gemini 2.5 Flash via `@google/generative-ai` SDK |
| **AI Grounding** | Google Search (live web citations) |
| **Maps** | Google Maps Embed API (polling station finder) |
| **Deployment** | Google Cloud Run (Docker) |
| **Security** | Helmet.js, Rate Limiting, DOMPurify, Input Validation |
| **Testing** | Jest, Supertest |

---

## ☁️ Google Services Integration

### 1. Google Gemini API (`@google/generative-ai` SDK)
- Uses the **official Node.js SDK** (not raw fetch) with `systemInstruction` for consistent, politically-neutral responses.
- Model: **gemini-2.5-flash** with `temperature: 0.7`, `maxOutputTokens: 1024`.
- **Safety settings** configured for all harm categories.
- Country-aware context injection (`[Context: Country=X]`) for localized answers.

### 2. Google Search Grounding
- Gemini is configured with `tools: [{ googleSearch: {} }]` to ground answers in **live web search results**.
- Grounding sources (web citations) are extracted from `groundingMetadata.groundingChunks` and displayed to the user.
- Ensures answers reflect **current** election dates, deadlines, and regulations.

### 3. Google Maps Platform (Maps Embed API)
- **Polling Station Finder**: Users enter an address or use GPS geolocation to find nearby polling stations.
- Embeds an interactive Google Map via the Maps Embed API.
- "Open in Google Maps" deep-link for full navigation.
- Country-specific search queries (e.g., "polling place" for USA, "polling booth" for India).

### 4. Google Cloud Run
- Containerized deployment using Docker.
- Auto-scaling, serverless infrastructure.
- Environment variables for secure API key management.

---

## ⚙️ Features & Evaluation Criteria Met

### 1. Code Quality & Architecture
* Modular backend with ES modules.
* Official `@google/generative-ai` SDK (not raw API calls).
* Clean separation: Timeline, Chat, Maps, Progress modules.
* Standardized error handling and API response structures.

### 2. Security 🔒
* **Helmet.js** for secure HTTP headers with strict CSP.
* **Dual Rate Limiting**: global (200/15min) + AI-specific (25/min).
* Strict **Input Validation** (length, type, sanitization).
* **DOMPurify** for XSS-safe Markdown rendering.
* API keys in environment variables, never exposed to frontend.

### 3. Efficiency ⚡
* **In-memory LRU cache** (500 entries) to avoid redundant Gemini API calls.
* **30-second timeout** with proper error handling.
* Static asset caching headers.
* Normalized cache keys for better hit rates.

### 4. Testing 🧪
* Automated testing with **Jest** and **Supertest**.
* API endpoint validation for edge cases and payload limits.

### 5. Accessibility ♿
* **Semantic HTML** (`<main>`, `<header>`, `role`, `aria-label`, `aria-live`).
* **Keyboard navigation** with focus-visible states.
* **ARIA roles** on timeline items, chat messages, and progress bar.
* High contrast UI with animated progress indicators.

### 6. Google Services Integration ☁️
* **Google Gemini API** — core AI engine (official SDK).
* **Google Search Grounding** — live web citations in responses.
* **Google Maps Embed API** — polling station finder with geolocation.
* **Google Cloud Run** — serverless deployment.

---

## 📁 Project Structure

```
Election-Navigator/
├── backend/
│   ├── public/
│   │   ├── index.html       # Frontend HTML (timeline, chat, Maps card)
│   │   ├── style.css        # Design system + Maps + grounding styles
│   │   └── script.js        # Client logic (timeline, chat, Maps, progress)
│   ├── server.js            # Express backend (Gemini SDK, Maps config, caching)
│   ├── server.test.js       # Jest/Supertest tests
│   ├── package.json
│   ├── Dockerfile
│   └── .env                 # API keys (GEMINI_API_KEY, GOOGLE_MAPS_API_KEY)
└── README.md
```

---

## ▶️ How to Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/your-username/election-navigator.git
cd election-navigator/backend
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env` file in the `backend/` directory:
```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_MAPS_API_KEY=your_maps_api_key
```

> **Note:** Enable these APIs in your [Google Cloud Console](https://console.cloud.google.com/apis/library):
> - Generative Language API (for Gemini)
> - Maps Embed API (for polling station finder)

### 4. Run Tests
```bash
npm test
```

### 5. Start server
```bash
npm start
```

### 6. Open in browser
Go to `http://localhost:8080`

---

## ☁️ Deployment (Google Cloud Run)

### Build and deploy
```bash
gcloud run deploy election-navigator \
  --source . \
  --project YOUR_PROJECT_ID \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars GEMINI_API_KEY=YOUR_KEY,GOOGLE_MAPS_API_KEY=YOUR_MAPS_KEY
```

---

## 🏁 Conclusion

This project demonstrates how **Google AI (Gemini)**, **Google Search Grounding**, and **Google Maps Platform** can be combined to simplify complex civic processes and make election information more accessible to citizens worldwide.
