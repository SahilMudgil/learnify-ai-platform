# Learnify — AI Course & Video Platform — Setup Guide

This package contains the complete source code for **Learnify**, the autonomous AI Course & Animated Video Generation Platform.

---

## 📁 Project Structure

* **`backend/`**: FastAPI server, LangChain/ChromaDB RAG, multi-agent planners (Visual Planner, Course Planner, Topic Agent, Jev Guardrails).
* **`frontend/`**: Next.js 16 (App Router), Tailwind CSS, interactive course studio, AI Tutor chatbot drawer.
* **`video-engine/`**: Remotion React-based 1080p animated video engine with 15+ architectural visual components.

---

## 🚀 Quick Setup Instructions

### 1. Backend Setup (FastAPI & Celery)
```bash
cd backend

# 1. Create and activate virtual environment
python -m venv venv
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Configure Environment Variables
# Copy .env.example to .env and insert your API keys:
# (GROQ_API_KEY, GEMINI_API_KEY, TAVILY_API_KEY, DATABASE_URL)

# 4. Start the FastAPI backend server (Port 8000)
uvicorn main:app --reload --port 8000

# 5. In a separate terminal, start the Celery async worker (Windows):
celery -A celery_app.celery_app worker --loglevel=info --pool=threads
```

---

### 2. Video Engine Setup (Remotion)
```bash
cd video-engine

# Install dependencies
npm install

# Test bundle build
npm run build
```

---

### 3. Frontend Setup (Next.js)
```bash
cd frontend

# Install dependencies
npm install

# Start development server (Port 3000)
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
