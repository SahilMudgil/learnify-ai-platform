# 🎓 Learnify — Autonomous Multi-Agent AI Course & Video Generation Platform

<p align="center">
  <img src="https://img.shields.io/badge/Next.js%2014-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/FastAPI-005571?style=for-the-badge&logo=fastapi" alt="FastAPI" />
  <img src="https://img.shields.io/badge/Python%203.10-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/PostgreSQL-Neon_Serverless-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL" />
  <img src="https://img.shields.io/badge/Redis-Upstash_Cloud-DC382D?style=for-the-badge&logo=redis&logoColor=white" alt="Redis" />
  <img src="https://img.shields.io/badge/Remotion-Video_Engine-0B84F3?style=for-the-badge" alt="Remotion" />
</p>

---

## 🌟 Overview

**Learnify** is an enterprise-grade, end-to-end autonomous learning platform that transforms any topic or curriculum query into a **complete multi-chapter course**, featuring:
- 📖 **Comprehensive interactive lessons** with structured theoretical explanations, prerequisites, and code examples.
- 🎬 **Dynamically rendered animated video lessons** synchronized with Microsoft Neural Edge-TTS voice narration using Remotion.
- 🧠 **Interactive AI Tutor Chatbot** with RAG-grounded topic memory.
- 📝 **Adaptive quizzes & verification assessments** with real-time feedback and knowledge evaluation.
- 🛡️ **Autonomous Multi-Agent architecture** with integrated fact-checking, guardrails, and automated verification scoring.

---

## 🚀 Key Features

### 1. 🤖 7-Agent Autonomous Pipeline
- **Course Planner Agent**: Decomposes broad subjects into structured pedagogical modules and chapters.
- **Topic Content Agent**: Synthesizes deep, accurate explanations with syntax-highlighted code.
- **Visual Planner Agent**: Transforms lesson scripts into synchronized multi-scene visual timing plans.
- **Voice & TTS Synthesizer**: Generates lifelike audio narration with millisecond-precision cadence alignment.
- **Remotion Video Renderer**: Spawns headless Chromium & FFmpeg to compile animated motion graphics at 30fps.
- **Judge & Fact-Checker Agent**: Evaluates generated content against ground truth references with automated scoring.
- **Interactive AI Tutor**: Chat with an AI assistant contextualized to the active lesson.

### 2. 🎥 Automated Programmatic Video Engine
- Powered by **Remotion** (React for Video).
- Dynamic data visualizations: Animated Trees, Neural Networks, Database Schema Diagrams, Sorting Visualizers, and Syntax Trees.
- Dynamic speed adjustment: Automatically stretches or condenses motion animations to match real speech duration.

### 3. 🛡️ Guardrails & Hallucination Mitigation
- Multi-tier retrieval-augmented generation (**RAG**) with ChromaDB & Tavily live search.
- Rule-based adversarial prompt injection defenses and automated topic grounding checks.

---

## 🏗️ System Architecture

```
 ┌─────────────────────────────────────────────────────────────┐
 │                  Next.js 14 Web Client                     │
 │          (React · Tailwind CSS · Clerk Authentication)      │
 └──────────────────────────────┬──────────────────────────────┘
                                │ REST APIs / Streaming SSE
 ┌──────────────────────────────▼──────────────────────────────┐
 │                    FastAPI Backend Core                     │
 │   • Multi-Agent Pipeline       • LangChain & Vector Memory  │
 │   • Asynchronous Job Queue     • Groq LPU & Gemini LLMs     │
 └──────────────┬──────────────────────────────┬───────────────┘
                │                              │
 ┌──────────────▼──────────────┐ ┌─────────────▼───────────────┐
 │       Cloud Persistence     │ │     Remotion Video Engine   │
 │  • Neon Serverless Postgres │ │  • React Canvas & Motion    │
 │  • Upstash Serverless Redis │ │  • Edge-TTS Audio Engine    │
 │                             │ │  • Headless Chromium/FFmpeg │
 └─────────────────────────────┘ └─────────────────────────────┘
```

---

## 💻 Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | Next.js 14 (App Router), React, TypeScript, Tailwind CSS, Lucide Icons, Clerk Auth |
| **Backend API** | FastAPI, Python 3.10, SQLAlchemy, Pydantic, Celery / Async Workers |
| **Video Engine** | Remotion, React 18, Node.js, FFmpeg, Microsoft Edge-TTS |
| **AI & LLM Services**| Groq (Llama-3.3-70b-versatile), Google Gemini 2.0 Flash, Tavily Search API |
| **Database & Cache**| Neon (Serverless PostgreSQL), Upstash (Serverless Redis), ChromaDB (Vector Store) |
| **Deployment** | Vercel (Frontend), Render / Cloud (Backend API) |

---

## ⚙️ Local Development Setup

### 1. Prerequisites
- **Python 3.10+**
- **Node.js 20+**
- **FFmpeg** installed and added to your system PATH

### 2. Clone the Repository
```bash
git clone https://github.com/SahilMudgil/learnify-ai-platform.git
cd learnify-ai-platform
```

### 3. Backend Setup
```bash
cd backend
python -m venv venv
# On Windows:
.\venv\Scripts\activate
# On Linux/macOS:
source venv/bin/activate

pip install -r requirements.txt
```
Copy `.env.example` to `.env` and fill in your API credentials:
```bash
cp .env.example .env
```
Start the backend server:
```bash
uvicorn main:app --reload --port 8000
```

### 4. Video Engine Setup
```bash
cd ../video-engine
npm install
```

### 5. Frontend Setup
```bash
cd ../frontend
npm install
npm run dev
```
Open **[http://localhost:3000](http://localhost:3000)** in your browser!

---

## 📜 License
This project is licensed under the MIT License.
