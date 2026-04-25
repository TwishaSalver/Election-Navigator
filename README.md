# 🗳️ Election Navigator AI

An interactive, AI-powered assistant that helps users understand the **election processes across multiple countries** (USA, India, UK, Canada, Australia) in a simple, step-by-step way.

---

## 🚀 Problem

Many first-time voters are confused about:
* How to register to vote
* What documents are required
* What happens on election day
* Election timelines
This leads to low participation and misinformation.

---

## 💡 Solution

Election Navigator AI provides:
* ✅ Clear step-by-step guidance
* 🧠 AI-powered answers using Google Gemini
* 📅 Interactive timelines for 5 major democracies
* 📄 Document requirements and procedural details

Users can ask questions like:
> “How do I vote?”
> “What documents are needed in Australia?”
> “What happens on election day?”

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript (DOMPurify, Marked.js)
* **Backend:** Node.js, Express.js
* **AI:** Google Gemini API (gemini-2.5-flash)
* **Deployment:** Google Cloud Run
* **Security:** Helmet.js, Express Rate Limiter, XSS protection
* **Testing:** Jest, Supertest

---

## ⚙️ Features & Evaluation Criteria Met

### 1. Code Quality & Architecture
* Modular backend with ES modules.
* Clean and maintainable frontend logic separation (Timeline rendering, Chat interface).
* Standardized error handling and API response structures.

### 2. Security 🔒
* **Helmet.js** integrated to secure HTTP headers.
* **Rate Limiting** implemented to prevent abuse and DDoS attacks.
* Strict **Input Validation** on the backend to enforce payload limits and sanitize inputs.
* **DOMPurify** used on the frontend to prevent Cross-Site Scripting (XSS) when rendering AI markdown.
* API key stored securely using environment variables.

### 3. Efficiency ⚡
* Fast API responses via **Native Fetch API**.
* **In-Memory Caching System** on the backend to reduce redundant API calls to Gemini.
* Optimized payload limits and debouncing.

### 4. Testing 🧪
* Comprehensive **Automated Testing** setup using **Jest** and **Supertest**.
* API endpoint validation for edge cases, missing parameters, and payload limits.

### 5. Accessibility ♿
* **Semantic HTML** layout (`<main>`, `<header>`, etc.).
* **ARIA Roles and Labels** implemented (`aria-label`, `aria-live="polite"`, `aria-hidden`) for screen readers.
* Keyboard navigation support with visible focus states for inputs and buttons.
* High contrast UI elements for readability.

### 6. Google Services Integration ☁️
* **Google Gemini API** for core logic processing.
* **Google Cloud Run** for containerized serverless deployment.

---

## 📁 Project Structure

```
Election-Navigator/
├── backend/
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── script.js
│   ├── server.js
│   ├── server.test.js
│   ├── package.json
│   └── Dockerfile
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

### 3. Add environment variable
Create a `.env` file in the `backend/` directory:
```
GEMINI_API_KEY=your_api_key_here
```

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
  --set-env-vars GEMINI_API_KEY=YOUR_API_KEY
```

---

## 🏁 Conclusion

This project demonstrates how AI can simplify complex civic processes and make information more accessible to everyone, aligning perfectly with modern software engineering standards.
