# 🗳️ Election Navigator AI

An AI-powered assistant that helps users understand the **election process in India** in a simple, step-by-step way.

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
* 📅 Simple timeline explanations
* 📄 Document requirements

Users can ask questions like:

> “How do I vote?”
> “What documents are needed?”
> “What happens on election day?”

---

## 🛠️ Tech Stack

* **Frontend:** HTML, JavaScript
* **Backend:** Node.js (Express)
* **AI:** Google Gemini API (Google AI Studio)
* **Deployment:** Google Cloud Run
* **Containerization:** Docker

---

## ⚙️ Features

* 💬 Chat-based interface
* 📋 Structured responses (Steps, Timeline, Notes)
* ⚡ Fast API responses
* 🔒 Secure API key handling using environment variables

---

## 🧠 AI Working

**Flow:**

User Input → Gemini API → Structured Response → Display

The AI is guided using a prompt that ensures:

* Simple language
* Step-by-step explanations
* No political bias
* Relevant timelines and documents

---

## 📁 Project Structure

```
Election-Navigator/
│
├── server.js
├── package.json
├── Dockerfile
├── public/
│   ├── index.html
│   ├── script.js
```

---

## ▶️ How to Run Locally

### 1. Clone the repo

```
git clone https://github.com/your-username/election-navigator.git
cd election-navigator
```

### 2. Install dependencies

```
npm install
```

### 3. Add environment variable

Create a `.env` file:

```
GEMINI_API_KEY=your_api_key_here
```

### 4. Start server

```
node server.js
```

### 5. Open in browser

```
http://localhost:8080
```

---

## ☁️ Deployment (Google Cloud Run)

### Build and deploy

```
gcloud auth login

gcloud config set project YOUR_PROJECT_ID

gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/election-ai

gcloud run deploy election-ai \
  --image gcr.io/YOUR_PROJECT_ID/election-ai \
  --platform managed \
  --allow-unauthenticated \
  --region asia-south1 \
  --set-env-vars GEMINI_API_KEY=YOUR_API_KEY
```

---

## 🔐 Security

* API key stored securely using environment variables
* No sensitive data exposed in frontend
* Backend handles all AI requests

---

## 🧪 Testing

Tested with:

* Basic queries (“How do I vote?”)
* Edge cases (“Can a 17-year-old vote?”)
* Missing information scenarios

---

## ♿ Accessibility

* Simple UI for easy navigation
* Clear and readable responses
* Minimal design for usability

---

## 📽️ Demo

(Add your demo video link here)

---

## 📌 Future Improvements

* 📍 Location-based election info
* 🗂️ Multi-language support
* 📱 Mobile-friendly UI
* 🧠 Conversation memory

---

## 🙌 Acknowledgements

Built using:

* Google AI Studio (Gemini API)
* Google Cloud Run

---

## 🏁 Conclusion

This project demonstrates how AI can simplify complex civic processes and make information more accessible to everyone.

> If it works once, it works. This is a prototype — built to learn, improve, and grow.
