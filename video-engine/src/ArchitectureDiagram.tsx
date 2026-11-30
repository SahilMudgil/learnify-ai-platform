import React from "react";

export const ArchitectureDiagram: React.FC = () => {
  return (
    <div
      style={{
        width: "2400px",
        height: "1400px",
        backgroundColor: "#030712",
        color: "#f8fafc",
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
        padding: "50px 70px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background Ambient Glows */}
      <div
        style={{
          position: "absolute",
          top: "-150px",
          left: "20%",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.12) 0%, transparent 70%)",
          filter: "blur(80px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "-150px",
          right: "20%",
          width: "900px",
          height: "900px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)",
          filter: "blur(90px)",
          pointerEvents: "none",
        }}
      />

      {/* Header Banner */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "2px solid rgba(56, 189, 248, 0.3)",
          paddingBottom: "25px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <span style={{ fontSize: "40px" }}>⚡</span>
            <h1
              style={{
                fontSize: "44px",
                fontWeight: 900,
                letterSpacing: "-1px",
                background: "linear-gradient(135deg, #ffffff 0%, #38bdf8 50%, #818cf8 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                margin: 0,
              }}
            >
              Learnify AI — End-to-End System Architecture & Execution Flow
            </h1>
          </div>
          <p style={{ fontSize: "20px", color: "#94a3b8", margin: "8px 0 0 56px" }}>
            Autonomous Multi-Agent AI Pipeline • 3-Tier Enterprise Architecture • Frame-Perfect 1080p Remotion Video Generation
          </p>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          <div style={{ backgroundColor: "rgba(56, 189, 248, 0.15)", border: "1.5px solid #38bdf8", padding: "10px 22px", borderRadius: "12px", fontSize: "16px", fontWeight: 700, color: "#38bdf8" }}>
            Next.js 16 • React 19
          </div>
          <div style={{ backgroundColor: "rgba(168, 85, 247, 0.15)", border: "1.5px solid #a855f7", padding: "10px 22px", borderRadius: "12px", fontSize: "16px", fontWeight: 700, color: "#a855f7" }}>
            FastAPI • Celery • Redis
          </div>
          <div style={{ backgroundColor: "rgba(16, 185, 129, 0.15)", border: "1.5px solid #10b981", padding: "10px 22px", borderRadius: "12px", fontSize: "16px", fontWeight: 700, color: "#10b981" }}>
            Remotion 4.0 • WebGL
          </div>
        </div>
      </div>

      {/* Main 3-Tier Flow Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "500px 1fr 520px", gap: "36px", margin: "25px 0", flex: 1 }}>
        
        {/* =========================================================================
            TIER 1: FRONTEND PRESENTATION
        ========================================================================= */}
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.75)",
            border: "2px solid rgba(56, 189, 248, 0.35)",
            borderRadius: "24px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "12px" }}>
            <span style={{ fontSize: "20px", fontWeight: 800, color: "#38bdf8", textTransform: "uppercase", letterSpacing: "1px" }}>
              Tier 1: Client & Presentation
            </span>
            <span style={{ fontSize: "12px", backgroundColor: "rgba(56, 189, 248, 0.2)", color: "#38bdf8", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>
              Next.js 16
            </span>
          </div>

          {/* User Input Card */}
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "18px" }}>
            <div style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>Step 1: User Initiation</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc", marginTop: "4px" }}>
              Prompt Submission & Auth
            </div>
            <p style={{ fontSize: "14px", color: "#cbd5e1", margin: "8px 0 0 0", lineHeight: 1.4 }}>
              Student inputs topic (e.g. <em>"B+ Tree Indexing"</em>). Clerk authenticates session and provides isolated <code>user_id</code>.
            </p>
          </div>

          {/* Real-time Progress Card */}
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(56, 189, 248, 0.3)", borderRadius: "16px", padding: "18px" }}>
            <div style={{ fontSize: "13px", color: "#38bdf8", fontWeight: 700, textTransform: "uppercase" }}>Live Polling & Visual Feedback</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc", marginTop: "4px" }}>
              Real-Time Progress Dashboard
            </div>
            <p style={{ fontSize: "14px", color: "#cbd5e1", margin: "8px 0 0 0", lineHeight: 1.4 }}>
              Polls <code>/api/jobs/{"{id}"}</code> every 1.5s. Displays granular steps: <em>Drafting &rarr; Auditing &rarr; Voice &rarr; 1080p Rendering</em>.
            </p>
            <div style={{ width: "100%", height: "8px", backgroundColor: "#0f172a", borderRadius: "999px", marginTop: "12px", overflow: "hidden" }}>
              <div style={{ width: "75%", height: "100%", background: "linear-gradient(90deg, #38bdf8, #10b981)" }} />
            </div>
          </div>

          {/* Completed Player Card */}
          <div style={{ backgroundColor: "rgba(16, 185, 129, 0.12)", border: "1.5px solid #10b981", borderRadius: "16px", padding: "18px", marginTop: "auto" }}>
            <div style={{ fontSize: "13px", color: "#10b981", fontWeight: 700, textTransform: "uppercase" }}>Interactive Video Player</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff", marginTop: "4px" }}>
              Lecture & AI Tutor Studio
            </div>
            <p style={{ fontSize: "14px", color: "#cbd5e1", margin: "8px 0 0 0", lineHeight: 1.4 }}>
              1080p Video Stream, Lower-Third Subtitles, 93% Academic Reliability Badge, Interactive Quizzes, and Slide-out AI Tutor.
            </p>
          </div>
        </div>

        {/* =========================================================================
            TIER 2: MULTI-AGENT ORCHESTRATION PIPELINE
        ========================================================================= */}
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.85)",
            border: "2px solid rgba(168, 85, 247, 0.4)",
            borderRadius: "24px",
            padding: "26px 32px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "10px" }}>
            <span style={{ fontSize: "20px", fontWeight: 800, color: "#c084fc", textTransform: "uppercase", letterSpacing: "1px" }}>
              Tier 2: Asynchronous Multi-Agent AI Engine (FastAPI + Celery + Redis)
            </span>
            <span style={{ fontSize: "12px", backgroundColor: "rgba(168, 85, 247, 0.2)", color: "#c084fc", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>
              7 Autonomous Agents
            </span>
          </div>

          {/* Grid of the 7 Agents */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", flex: 1 }}>
            
            {/* Agent 1: Research */}
            <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(56, 189, 248, 0.35)", borderRadius: "14px", padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 800 }}>AGENT 1 • RESEARCH</span>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>Groq Llama 3.3 70B</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", margin: "4px 0" }}>
                Curriculum Synthesis & RAG
              </div>
              <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, lineHeight: 1.35 }}>
                Searches ChromaDB vector index & Tavily web. Synthesizes explanation, intuition, code snippets, quizzes, and 8-scene spoken script.
              </p>
            </div>

            {/* Agent 2: Judge */}
            <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(244, 63, 94, 0.4)", borderRadius: "14px", padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#f43f5e", fontWeight: 800 }}>AGENT 2 • QUALITY GATE</span>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>Gemini 2.5 Flash</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", margin: "4px 0" }}>
                LLM-as-a-Judge Audit (4 Axes)
              </div>
              <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, lineHeight: 1.35 }}>
                Audits Factual Accuracy, Grounding, Code, Pedagogy. <strong>Auto-Refinement Loop:</strong> If score &lt; 75%, feeds critique back to Agent 1!
              </p>
            </div>

            {/* Agent 3: Visual Planner */}
            <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(251, 191, 36, 0.4)", borderRadius: "14px", padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#fbbf24", fontWeight: 800 }}>AGENT 3 • VISUAL PLANNER</span>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>Domain Classifier</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", margin: "4px 0" }}>
                16-Domain Scene Blueprints
              </div>
              <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, lineHeight: 1.35 }}>
                Enforces anti-contamination guardrails. Maps 8 scenes to dedicated React components: <code>b_plus_tree</code>, <code>sql_join</code>, <code>sigmoid</code>.
              </p>
            </div>

            {/* Agent 4: Neural TTS */}
            <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(168, 85, 247, 0.4)", borderRadius: "14px", padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#c084fc", fontWeight: 800 }}>AGENT 4 • VOICE SYNTHESIS</span>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>Edge-TTS</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", margin: "4px 0" }}>
                Neural Speech & Fallback
              </div>
              <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, lineHeight: 1.35 }}>
                Generates natural voiceover (<code>en-US-GuyNeural</code>). 3-tier fallback: Cloud Edge-TTS &rarr; Windows SAPI offline &rarr; speech cadence estimation.
              </p>
            </div>

            {/* Agent 5: Mutagen */}
            <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(16, 185, 129, 0.4)", borderRadius: "14px", padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#10b981", fontWeight: 800 }}>AGENT 5 • AUDIO CADENCE</span>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>mutagen.mp3.MP3</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", margin: "4px 0" }}>
                Millisecond Timing Sync
              </div>
              <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, lineHeight: 1.35 }}>
                Measures exact audio lengths. Recalibrates scene timestamps: <code>Duration = max(3.0s, length + 0.4s)</code>. Eliminates early cutoffs!
              </p>
            </div>

            {/* Agent 6: Remotion */}
            <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(6, 182, 212, 0.4)", borderRadius: "14px", padding: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "12px", color: "#06b6d4", fontWeight: 800 }}>AGENT 6 • VIDEO RENDERER</span>
                <span style={{ fontSize: "11px", color: "#94a3b8", fontFamily: "monospace" }}>Remotion 4.0</span>
              </div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#f8fafc", margin: "4px 0" }}>
                Headless React 1080p Canvas
              </div>
              <p style={{ fontSize: "12px", color: "#cbd5e1", margin: 0, lineHeight: 1.35 }}>
                Renders programmatic React motion graphics frame-by-frame. 4x multi-process Chromium workers with WebGL GPU acceleration.
              </p>
            </div>
          </div>

          {/* Agent 7: FFmpeg banner */}
          <div style={{ backgroundColor: "rgba(10, 15, 30, 0.7)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: "12px", padding: "12px 18px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "20px" }}>🎬</span>
              <span style={{ fontSize: "14px", fontWeight: 800, color: "#f8fafc" }}>AGENT 7: FFmpeg Audio-Video Multiplexer</span>
            </div>
            <span style={{ fontSize: "13px", color: "#94a3b8" }}>
              Binds visual Remotion frames + neural audio track &rarr; Encodes AAC 192k &rarr; Exports streaming MP4
            </span>
          </div>
        </div>

        {/* =========================================================================
            TIER 3: PERSISTENCE & TUTOR
        ========================================================================= */}
        <div
          style={{
            backgroundColor: "rgba(15, 23, 42, 0.75)",
            border: "2px solid rgba(16, 185, 129, 0.35)",
            borderRadius: "24px",
            padding: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid rgba(255,255,255,0.1)", paddingBottom: "12px" }}>
            <span style={{ fontSize: "20px", fontWeight: 800, color: "#10b981", textTransform: "uppercase", letterSpacing: "1px" }}>
              Tier 3: Persistence & Delivery
            </span>
            <span style={{ fontSize: "12px", backgroundColor: "rgba(16, 185, 129, 0.2)", color: "#10b981", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>
              Postgres + Chroma
            </span>
          </div>

          {/* PostgreSQL Card */}
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "18px" }}>
            <div style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>Relational Storage</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc", marginTop: "4px" }}>
              PostgreSQL Schema (SQLAlchemy)
            </div>
            <p style={{ fontSize: "13px", color: "#cbd5e1", margin: "8px 0 0 0", lineHeight: 1.4 }}>
              Stores normalized entities: <code>courses</code>, <code>chapters</code>, <code>lessons</code>, <code>lesson_contents</code>, <code>quizzes</code>, and <code>generation_jobs</code>.
            </p>
          </div>

          {/* ChromaDB Card */}
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", border: "1.5px solid rgba(255,255,255,0.1)", borderRadius: "16px", padding: "18px" }}>
            <div style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>Dense Vector Store</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc", marginTop: "4px" }}>
              ChromaDB Semantic Embeddings
            </div>
            <p style={{ fontSize: "13px", color: "#cbd5e1", margin: "8px 0 0 0", lineHeight: 1.4 }}>
              Embeds authoritative textbook chapters and curricula to power sub-second semantic RAG queries.
            </p>
          </div>

          {/* AI Tutor Card */}
          <div style={{ backgroundColor: "rgba(56, 189, 248, 0.12)", border: "1.5px solid #38bdf8", borderRadius: "16px", padding: "18px", marginTop: "auto" }}>
            <div style={{ fontSize: "13px", color: "#38bdf8", fontWeight: 700, textTransform: "uppercase" }}>Live Student Support</div>
            <div style={{ fontSize: "18px", fontWeight: 800, color: "#ffffff", marginTop: "4px" }}>
              Context-Aware AI Tutor
            </div>
            <p style={{ fontSize: "13px", color: "#cbd5e1", margin: "8px 0 0 0", lineHeight: 1.4 }}>
              Grounded in the lesson's exact transcript and code. Answers student doubts, generates alternate analogies, and traces algorithms.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Footer Info Strip */}
      <div
        style={{
          borderTop: "1.5px solid rgba(255, 255, 255, 0.1)",
          paddingTop: "18px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "14px",
          color: "#94a3b8",
        }}
      >
        <div>
          🔒 <strong>Defensive Fallback Protocol:</strong> Automatic offline Windows SAPI fallback + WebGL memory safety recovery + Gemini self-correction loop.
        </div>
        <div>
          ⚡ <strong>Performance Profile:</strong> Under 2 minutes average render time across 8 full-HD animated scenes.
        </div>
      </div>
    </div>
  );
};
