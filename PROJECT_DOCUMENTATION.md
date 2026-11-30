# 🎓 Learnify — Comprehensive Project Documentation

---

## 📌 1. Project Overview (What is Learnify?)

**Learnify** is an end-to-end, automated educational platform that turns any user-requested topic into a complete, multimedia micro-course in seconds.

Instead of just outputting a block of text, the platform coordinates multiple specialized AI agents, speech synthesis engines, a vector database, and a programmatic video rendering engine to produce a **complete, interactive learning module**.

### When a user enters a topic (e.g., *"TCP/IP Protocol"*, *"Gradient Descent"*, or *"Binary Search"*), the platform automatically creates:
1. **Structured Educational Micro-Lecture**: Clean, formatted markdown reading material with real-world analogies, step-by-step mechanics, architecture breakdowns, comparison tables, and code/data traces.
2. **Automated AI Fact-Checking Badge**: An independent verification report evaluating core factual claims against computer science knowledge, displaying an accuracy percentage score.
3. **Interactive Knowledge Check (Quiz)**: Multiple-choice questions with answer keys and detailed pedagogical explanations for immediate self-testing.
4. **24/7 Contextual AI Tutor Chatbot**: A slide-out conversational tutor that students can ask questions to at any time, grounded in course materials via RAG (Retrieval-Augmented Generation).
5. **Broadcast-Quality 1080p Animated Video**: A complete MP4 video with motion graphics, animated diagrams (state machines, layer stacks, pipelines, memory ribbons), lower-third captions, and a natural human-like AI voiceover narration—all perfectly synchronized.

---

## 🏗️ 2. High-Level System Architecture

The project is structured into three decoupled layers: **Frontend**, **Backend**, and **Video Engine**, connected through REST APIs, Redis task queues, and persistent databases.

```mermaid
graph TD
    User([👤 Student / User]) -->|1. Requests Topic & Difficulty| FE[Next.js 16 Frontend]
    FE -->|2. POST /api/jobs/generate-video| BE[FastAPI Backend]
    
    subgraph "Backend Services & Background Worker"
        BE -->|3. Dispatches Task| Q[(Redis Queue / Celery)]
        Q --> W[Worker Pipeline]
        
        W -->|Step A: Formulate Curriculum| TA[Topic Agent - Groq 120B]
        W -->|Step B: Fact-Check Claims| VA[Verification Agent - Groq 20B]
        W -->|Step C: Plan Visual Scenes| VP[Visual Planner Agent - Groq 120B]
        W -->|Step D: Neural Voiceover TTS| TTS[Edge-TTS + Mutagen Duration]
        W -->|Step E: Render MP4| RE[Remotion Engine]
        
        W -->|Saves Records| DB[(PostgreSQL Database)]
        W -->|Updates Progress| Redis[(Redis Progress Cache)]
    end

    FE -->|4. Polls Status & Progress| Redis
    RE -->|Generates MP4| Static[FastAPI Static Video Mount]
    FE -->|5. Plays Video & Displays Lesson| Static
    FE -->|6. Student Asks AI Tutor| Chat[Chat Agent + ChromaDB RAG]
```

---

## 🤖 3. AI Models & Services Used

| Model / Service | Provider | Role in the Platform | Why It Was Chosen |
| :--- | :--- | :--- | :--- |
| **`openai/gpt-oss-120b`** | **Groq LPU Cloud** | **Primary Curriculum & Visual Planner Agent** | Incredible reasoning capacity, produces structured JSON reliably, and runs at **300+ tokens/second** on Groq LPUs, eliminating 60s+ waiting times. |
| **`openai/gpt-oss-20b`** | **Groq LPU Cloud** | **Fact-Verification Agent** | Lightweight, blazingly fast (<1 sec response), ideal for verifying individual factual assertions in parallel threads. |
| **`gemini-embedding-2-preview`** | **Google Gemini AI** | **Vector Embeddings (RAG)** | 768-dimensional high-quality semantic representations for document chunk indexing and semantic question retrieval. |
| **`en-US-GuyNeural`** | **Microsoft Edge Neural TTS** | **Voiceover Narration** | High-fidelity, warm, natural educator cadence without robotic artifacts or expensive per-character API costs. |

---

## 📚 4. Libraries & Technologies Used

### Backend (Python 3.11+)
- **`fastapi` & `uvicorn`**: High-performance asynchronous web framework serving REST endpoints, background tasks, and static video files.
- **`sqlalchemy` & `psycopg2-binary`**: Object-Relational Mapping (ORM) and PostgreSQL database driver for relational data modeling.
- **`celery` & `redis`**: Distributed asynchronous task execution engine and Redis memory broker for heavy rendering jobs and live progress tracking.
- **`groq`**: Python SDK for ultra-fast LLM inference via Groq LPUs.
- **`chromadb`**: Local persistent vector database storing chunked PDF course textbooks and semantic question-answer caches.
- **`langchain` / `langchain-community` / `langchain-google-genai`**: Document loading (`PyPDFLoader`), semantic text splitting (`RecursiveCharacterTextSplitter`), and Google Generative AI embeddings.
- **`edge-tts`**: Asynchronous Python wrapper for Microsoft Edge's neural text-to-speech engine.
- **`mutagen`**: Audio metadata library used to measure exact spoken audio duration down to the millisecond (`audio.info.length`).
- **`pydantic` & `pydantic-settings`**: Schema validation, serialization, and environment configuration.

### Video Rendering Engine (Remotion & React)
- **`remotion` (v4.0.526)**: Programmatic video creation framework in React. Allows rendering React components frame-by-frame into high-definition video.
- **`@remotion/cli`**: Headless command-line tool executed by Python subprocess to render React scenes into MP4 files using Chrome Puppeteer and Chromium hardware acceleration.
- **`react` & `react-dom` (v19)**: Component-based UI engine powering custom animated diagrams, glassmorphic cards, timelines, and memory ribbons.

### Frontend (Next.js & TypeScript)
- **`next` (v16.3 App Router)**: Server-side rendering, client hydration, and routing.
- **`react` (v19)**: Client-side interactive states, quiz evaluations, and video player mounting.
- **`@clerk/nextjs`**: Authentication, user session management, and access protection.
- **`tailwindcss` (v4)**: Modern styling framework configured with custom glassmorphism, radial gradients, glowing cards, and responsive grids.
- **`react-markdown` & `remark-gfm`**: Renders markdown lesson content with tables, syntax-highlighted code blocks, copy buttons, and callout badges.

### Infrastructure & Databases
- **PostgreSQL**: Relational database storing users, courses, chapters, lessons, lesson contents, video records, quizzes, quiz attempts, and student progress.
- **Redis (Docker: `redis:alpine`)**: In-memory store for Celery task queuing and dynamic job progress polling.
- **Docker**: Container runtime for local Redis.

---

## 🧠 5. Key AI Agents & Techniques

The platform relies on a **Multi-Agent Collaborative Architecture**, where each agent specializes in one core task:

```
[User Request] 
       │
       ▼
 1. TopicAgent ──────────► Formulates curriculum, explanations & video narration script
       │
       ▼
 2. VerificationAgent ───► Extracts testable claims & calculates factual truth score (%)
       │
       ▼
 3. VisualPlannerAgent ──► Translates script into interactive scene blueprints (JSON)
       │
       ▼
 4. TTS & Sync Engine ───► Generates audio, measures duration, and calculates exact frames
       │
       ▼
 5. Remotion Engine ─────► Programmatically renders 1080p MP4 with synced voiceover
```

### 1. Curriculum & Content Generator (`TopicAgent`)
- Uses `openai/gpt-oss-120b` with structured JSON schema enforcement.
- Formulates a complete pedagogical lesson with:
  - Core Intuition & Everyday Metaphor
  - Why It Matters & The Problem It Solves
  - Step-by-Step Mechanical Flow
  - Layer/Component Breakdown (with postal/everyday analogies)
  - Comparison Table (Naive vs. Optimal or Layer vs. Layer)
  - Code Implementation or Real-World Data Walkthrough
  - Common Pitfalls & Pro Tips
  - Natural conversational video script
  - Conceptual multiple-choice quiz questions

### 2. Claim Extractor & Verification Agent (`VerificationAgent`)
- **Extraction**: Breaks the generated text into 3 to 4 standalone, testable factual propositions.
- **Parallel Verification**: Uses a `ThreadPoolExecutor` to run `openai/gpt-oss-20b` concurrently across all claims.
- **Scoring**: Computes an accuracy score (e.g. 100% or 95%) and appends an official **AI Verification Report** badge to the lesson.

### 3. Visual Scene Director (`VisualPlannerAgent`)
- Reads the video script and analyzes the subject domain (e.g. networking, algorithms, generative AI, system architecture).
- Dynamically selects appropriate visual templates (e.g., `layer_stack`, `system_pipeline`, `array_memory`, `tree_structure`, `comparison_matrix`).
- Adapts the pacing, scene count, and narration length according to the selected difficulty.

### 4. 24/7 Context-Aware AI Tutor (`ChatAgent`)
- Accessible via a slide-out drawer on every lesson page.
- Queries ChromaDB vector storage for relevant course material chunks.
- If chunks are found, it grounds the answer in the retrieved context.
- Maintains an encouraging, step-by-step tutoring tone to clarify student doubts without hallucinations.

### 5. Multi-Tier Pedagogical Adaptation Engine
The platform dynamically alters both written content and video blueprints based on the student's chosen level:
- **Beginner**: 
  - Video: **5 Scenes (~55–60 seconds)**.
  - Pacing: 22–30 words per scene.
  - Style: Relatable everyday analogies, friendly tone, visual flow steps. Strict rule: **no unneeded code snippets on conceptual topics**.
- **Intermediate**: 
  - Video: **7 Scenes (~1:25–1:35 minutes)**.
  - Pacing: 35–45 words per scene.
  - Style: Operational mechanics, data flows, validation boundaries, comparison cards, and trade-offs.
- **Advanced**: 
  - Video: **8 Scenes (~2:00–2:15 minutes)**.
  - Pacing: 45–55 words per scene.
  - Style: Exhaustive technical depth, protocol bit headers (SYN/ACK flags, 32-bit sequence numbers), state machines, sliding-window flow control (rwnd), congestion avoidance (Cubic vs. BBR), and kernel bypass.

---

## 🎬 6. Video Generation & Audio-Scene Synchronization (Deep Dive)

A common challenge in AI video creation is **audio desynchronization**: if an AI voice speaks for 14 seconds but the visual animation only plays for 10 seconds, the slides cut off prematurely or freeze awkwardly. 

Our system solves this with a **dynamic, duration-driven synchronization pipeline**.

```mermaid
sequenceDiagram
    autonumber
    participant VP as Visual Planner Agent
    participant TTS as Edge-TTS Service
    participant Mutagen as Mutagen Audio Analyzer
    participant Sync as Sync & Frame Calculator
    participant Remotion as Remotion Video Engine (React)

    VP->>TTS: 1. Supplies scenes with narration text
    par Parallel Synthesis
        TTS->>TTS: Generate scene_1.mp3
        TTS->>TTS: Generate scene_2.mp3
        TTS->>TTS: Generate scene_3.mp3
    end
    TTS->>Mutagen: 2. Passes saved MP3 files
    Mutagen-->>Sync: 3. Returns exact audio lengths (e.g., 8.42s, 11.20s, 9.15s)
    Sync->>Sync: 4. Adds +0.4s safety buffer & computes continuous timeline
    Sync->>Sync: 5. Calculates startFrame & durationInFrames at 30 FPS
    Sync->>Remotion: 6. Supplies synced JSON props { scenes: [...] }
    Remotion->>Remotion: 7. Wraps each scene in <Sequence> with <SceneRenderer> & <Audio>
    Remotion-->>Remotion: 8. Renders synchronized 1080p MP4
```

### Step-by-Step Synchronization Mechanism:

#### Step 1: Script & Scene Blueprint Planning
The `VisualPlannerAgent` produces a structured list of scenes. Each scene contains:
- `scene_id`: Sequential number (1, 2, 3...)
- `narration`: The exact conversational sentence the AI narrator will speak
- `visual_type`: Which visual component to display (e.g. `layer_stack`, `comparison`, `system_pipeline`)
- `visual_data`: The specific data payload (labels, layers, stages, comparison points)
- `text`: Scene title / header banner

#### Step 2: Parallel Voiceover Synthesis (`edge_tts`)
The backend uses Python's asynchronous event loop (`asyncio.gather`) to send all scene narrations to Microsoft Edge Neural TTS in parallel.
- Voice used: `en-US-GuyNeural` (natural, engaging educator tone).
- Files saved: `video-engine/public/audio/narration_{topic_id}_scene_{scene_id}.mp3`.

#### Step 3: Exact Spoken Audio Duration Measurement (`mutagen`)
As soon as the MP3 files are written to disk, the backend reads each file using the `mutagen.mp3.MP3` library:
```python
audio = MP3(full_path)
duration_sec = round(audio.info.length, 2) # e.g. 11.45 seconds
```
Because speech pace varies depending on words, syllables, and punctuation, **we never assume a fixed duration**. We measure the real audio down to the centisecond!

#### Step 4: Dynamic Timeline & Buffer Calculation
To ensure the voiceover never feels rushed and has room to breathe before the next scene starts:
1. We add a **+0.4 second buffer** to each measured duration:
   $$\text{scene\_duration} = \max(3.0, \text{audio\_duration} + 0.4)$$
2. We compute continuous sequential timestamps:
   - **Scene 1**: `start_time = 0.0s`, `end_time = 0.0 + 8.82 = 8.82s`
   - **Scene 2**: `start_time = 8.82s`, `end_time = 8.82 + 13.50 = 22.32s`
   - **Scene 3**: `start_time = 22.32s`, `end_time = 22.32 + 10.10 = 32.42s`

#### Step 5: Frame Conversion & `<Sequence>` Lockstep in Remotion
Remotion operates on **Frames** at **30 Frames Per Second (FPS)**.
In `video-engine/src/Root.tsx`:
```tsx
const FPS = 30;

scenes.map((scene) => {
  const startFrame = Math.round(scene.start_time * FPS);
  const durationInFrames = Math.max(30, Math.round((scene.end_time - scene.start_time) * FPS));

  return (
    <Sequence
      key={scene.scene_id}
      from={startFrame}
      durationInFrames={durationInFrames}
    >
      {/* 1. Visual Graphic for this scene */}
      <SceneRenderer scene={scene} />

      {/* 2. Spoken voiceover for this exact scene */}
      {scene.audio_src && (
        <Audio src={staticFile(scene.audio_src)} />
      )}
    </Sequence>
  );
});
```
**Why this guarantees perfect synchronization:**
- Because both `<SceneRenderer>` and `<Audio>` are encapsulated inside the exact same `<Sequence from={startFrame} durationInFrames={durationInFrames}>`, the audio voiceover starts on the very first frame of the visual entrance transition and ends right as the visual transitions to the next scene.
- There is zero drift over time because each scene resets to its own absolute timestamp!

#### Step 6: Dynamic Composition Duration (`calculateMetadata`)
Instead of a fixed video length (e.g. 60 seconds), Remotion's `calculateMetadata` inspects the final scene's `end_time`:
```tsx
calculateMetadata={({ props }) => {
  const scenes = props.scenes || [];
  const lastScene = scenes[scenes.length - 1];
  const totalDurationSec = lastScene ? lastScene.end_time : 50;
  return {
    durationInFrames: Math.ceil(totalDurationSec * FPS),
    props,
  };
}}
```
The resulting video dynamically shrinks or expands to match the exact audio length of the entire lesson.

#### Step 7: Headless Hardware-Accelerated Rendering
The backend runs Remotion via CLI:
```bash
remotion render CourseLessonVideo output.mp4 --props=temp_props.json --scale=0.6667 --concurrency=2 --gl=angle --crf=23 --overwrite
```
- **Scale `0.6667`**: High-Definition 720p scaling for fast rendering while preserving crystal-clear vector text.
- **Concurrency `2`**: Multi-worker parallel frame rendering across CPU cores.
- **`--gl=angle`**: GPU hardware rendering with software OpenGL fallback.

---

## 🎨 7. Supported Visual Scene Types

The `SceneRenderer` and `VisualLibrary` support a rich palette of animated components:

| Visual Type Name | Visual Representation & Animation | Best Used For |
| :--- | :--- | :--- |
| **`title_card`** | Glowing cosmic badge, gradient headline typography, and subtitle intuition hook. | Scene 1: Problem framing & high-level overview. |
| **`flow_steps`** | 3-card progressive grid with numbered badge indicators and drop-in animations. | High-level 3-stage workflows or processes. |
| **`layer_stack`** | Tiered vertical stack with highlighted focus layer, active status glows, and encapsulation arrows. | OSI 7-Layer Model, TCP/IP 4-Layer Stack, Software Architecture Tiers. |
| **`system_pipeline`** | Horizontal pipeline with connected nodes, pulsing active stage, icon badges, and status pills. | End-to-end data packet travel, CI/CD, ML training pipelines. |
| **`array_memory`** | Contiguous memory address cells with animated pointers (`Low`, `Mid`, `High`) and value highlights. | Arrays, Binary Search, Two Pointers, Index Bounds. |
| **`linked_list`** | Sequential heap nodes with data values, next pointer addresses, glowing arrows (`➔` / `⇄`), and `NULL` termination. | Singly Linked Lists, Doubly Linked Lists, Pointer Rewiring, Head/Tail operations. |
| **`string_visual`** | Character memory ribbon with ASCII byte codes, string indices, null-terminator `\0`, and sliding window pointers (`L`, `R`). | Substrings, Palindromes, Two-Pointer String algorithms, Sliding Window. |
| **`tcp_handshake`** | Dual-host timeline (Client vs Server) showing state transitions (`LISTEN`, `SYN_SENT`, `SYN_RCVD`, `ESTABLISHED`) and in-flight packets (`SYN`, `SYN-ACK`, `ACK`). | TCP 3-Way Handshake, Connection Teardown (FIN/ACK), Reliable Transport. |
| **`packet_header`** | 32-bit protocol header grid showing Ports, Sequence/ACK numbers, Flags (`SYN`, `ACK`, `FIN`, `RST`), Window Size, and Encapsulation. | TCP Segment Headers, IPv4 Packet Headers, Protocol Bitfield Specification. |
| **`network_topology`**| Hop-by-hop packet routing diagram (Client ➔ Local Gateway ➔ DNS Resolver ➔ Core Backbone ➔ Web Server) with real IP hops and ARP/CIDR details. | Network Routing, End-to-End Packet Travel, DNS Resolution, Client-Server architecture. |
| **`tree_structure`** | Hierarchical node graph with parent-child SVG connecting lines and active search paths. | Decision Trees, Binary Search Trees, Heaps, Trie structures. |
| **`genai_transformer`**| Token embedding ribbon, multi-head self-attention heat matrix, and feed-forward output layer. | LLMs, Transformers, Attention Mechanism, Tokenization. |
| **`agentic_loop`** | 4-quadrant cyclical control loop (Perceive ➔ Plan ➔ Act ➔ Reflect) with rotating state badges. | Autonomous Agents, ReAct loops, Reinforcement Learning. |
| **`cycle_loop`** | Circular feedback diagram with directional flow arrows and stage descriptions. | Event loops, state synchronization, TCP 3-way handshake. |
| **`comparison`** | Side-by-side cards (❌ Naive/Unchecked vs. ✅ Optimized/Sliding-Window). | Comparing brute-force vs. optimized methods, stop-and-wait vs. sliding window. |
| **`comparison_matrix`**| Structured technical matrix comparing features, header sizes, and complexity. | Protocol feature comparisons (e.g. TCP vs. UDP vs. QUIC). |
| **`code_snippet`** | Dark-mode IDE code window with syntax highlighting and language badge. | Algorithm implementation code in Python / JavaScript. |
| **`text_bullets`** | Glowing bulleted list with key takeaways and summary principles. | Final scene: Core takeaways and engineering synthesis. |

---

## 🗄️ 8. Database Schema & Data Models

The platform uses **PostgreSQL** via SQLAlchemy models (`models.py`):

```mermaid
erDiagram
    User ||--o{ Course : creates
    User ||--o{ Lesson : owns
    User ||--o{ GenerationJob : triggers
    Course ||--o{ Chapter : contains
    Chapter ||--o{ Lesson : organizes
    Lesson ||--|| LessonContent : has
    Lesson ||--|| Video : has
    Lesson ||--|| Quiz : has
    Quiz ||--o{ QuizAttempt : records
    User ||--o{ StudentProgress : tracks
    GenerationJob ||--o{ AgentRun : logs
```

### Core Database Entities:
1. **`User`**: Linked with Clerk Authentication (`clerk_id`, `email`).
2. **`Lesson`**: The central course module (`id`, `title`, `topic`, `difficulty`, `status`).
3. **`LessonContent`**: Detailed written text (`explanation`, `summary`, `learning_objectives_json`, `prerequisites_json`).
4. **`Video`**: Video status and assets (`video_url`, `script_text`, `render_status`).
5. **`Quiz` & `QuizAttempt`**: Multiple-choice assessment questions and student score tracking.
6. **`GenerationJob` & `AgentRun`**: Asynchronous background generation progress, stage tracking, error logs, and execution times.
7. **`ChromaDB Collections`**:
   - `course_knowledge_base`: Stores embedded PDF textbook and research chunks.
   - `qa_cache`: Stores semantic question-answer pairs for instant lookup.

---

## ⚡ 9. Asynchronous Job & Progress Tracking (Celery & Redis)

Because generating content, creating audio, and rendering an MP4 video takes 20 to 45 seconds, the application **never blocks the HTTP request**.

### Workflow:
1. The frontend sends `POST /api/jobs/generate-video`.
2. The server creates a unique `job_id` and initial state in **Redis**:
   ```json
   {
     "job_id": "job_a1b2c3d4",
     "progress": 5,
     "status": "QUEUED",
     "steps": {
       "research": "pending",
       "content": "pending",
       "script": "pending",
       "visuals": "pending",
       "tts": "pending",
       "rendering": "pending"
     }
   }
   ```
3. The job is dispatched to a **Celery Worker** (or fallback FastAPI `BackgroundTask`).
4. The worker executes each pipeline stage, progressively updating Redis:
   - **15%**: Formulating Curriculum & Pedagogy
   - **45%**: Content Written & Fact Verification Complete
   - **65%**: Visual Scene Blueprints Planned
   - **75%**: Neural Audio Synthesized & Synced
   - **90%**: Remotion 1080p Video Rendered
   - **100%**: Saved to PostgreSQL & Ready to View
5. The Next.js frontend polls `GET /api/jobs/{job_id}/status` every 1.5 seconds, displaying an animated progress bar and live status indicators.

---

## 🚀 10. How the Project is Run

The platform includes a one-click launcher script `start_platform.bat` that automatically starts all services:

```bat
:: 1. Ensures Redis Docker container is active on Port 6379
docker run -d --name redis-server -p 6379:6379 redis:alpine

:: 2. Launches FastAPI Backend on Port 8000
uvicorn main:app --reload --port 8000

:: 3. Launches Celery Background Worker
celery -A celery_app worker --loglevel=info -P solo

:: 4. Launches Next.js Frontend on Port 3000
npm run dev
```

### URLs & Ports:
- **Frontend App**: `http://localhost:3000`
- **Backend API**: `http://localhost:8000`
- **Interactive API Documentation (Swagger)**: `http://localhost:8000/docs`
- **Redis Queue**: `localhost:6379`
- **Remotion Video Studio (Optional Dev Mode)**: `cd video-engine && npm run dev`

---

## 📈 11. Summary of What We Have Achieved

| Milestone | What was built |
| :--- | :--- |
| **Level 1–4** | Full-stack foundation: Next.js 16 + Tailwind CSS v4, Clerk Auth, FastAPI, PostgreSQL relational schema, Celery + Redis architecture. |
| **Level 5** | RAG Knowledge Engine: ChromaDB vector store, LangChain PDF document loader, recursive chunking, and Google Gemini embeddings. |
| **Level 6** | Automated Fact Verification: LLM-powered atomic claim extraction and parallel multi-claim factual scoring with truth badges. |
| **Level 7** | Visual Scene Planner Agent: Automated educational video director converting scripts into structured, difficulty-adapted scene blueprints. |
| **Level 8** | Remotion Video Engine: 12+ custom animated React visual components, kinetic typography, glassmorphism, and lower-third captions. |
| **Level 9** | Voiceover & Scene Sync Engine: Microsoft Edge Neural TTS + Mutagen centisecond duration measurement + dynamic Remotion Sequence frame alignment. |
| **Level 10** | End-to-End Orchestration: Full asynchronous Celery pipeline, live progress tracking modal, persistent lesson viewer, interactive quiz, and 24/7 AI tutor chatbot. |
