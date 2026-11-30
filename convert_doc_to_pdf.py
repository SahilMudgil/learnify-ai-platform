import os
import sys
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

class NumberedCanvas(canvas.Canvas):
    """
    Two-pass canvas to dynamically compute and display 'Page X of Y' with running headers and footers.
    """
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            canvas.Canvas.showPage(self)
        canvas.Canvas.save(self)

    def draw_page_decorations(self, page_count):
        self.saveState()
        self.setFont("Helvetica-Bold", 7.5)
        self.setFillColor(colors.HexColor("#64748b"))
        
        # Header (Pages 2+)
        if self._pageNumber > 1:
            self.drawString(54, 11 * inch - 36, "AI Course Platform - Full Architecture, Models, Video & Audio Sync Documentation")
            self.setStrokeColor(colors.HexColor("#cbd5e1"))
            self.setLineWidth(0.5)
            self.line(54, 11 * inch - 42, 8.5 * inch - 54, 11 * inch - 42)
        
        # Footer (All pages)
        self.setStrokeColor(colors.HexColor("#e2e8f0"))
        self.setLineWidth(0.5)
        self.line(54, 46, 8.5 * inch - 54, 46)
        
        self.setFont("Helvetica", 7.5)
        self.drawString(54, 32, "AI Course Platform - Complete Technical Specification")
        page_text = f"Page {self._pageNumber} of {page_count}"
        self.drawRightString(8.5 * inch - 54, 32, page_text)
        self.restoreState()


def generate_pdf(output_path: str):
    doc = SimpleDocTemplate(
        output_path,
        pagesize=letter,
        leftMargin=54,
        rightMargin=54,
        topMargin=54,
        bottomMargin=54
    )
    
    printable_width = 8.5 * inch - 108  # 504 points
    styles = getSampleStyleSheet()

    # Color Palette
    c_primary = colors.HexColor("#0f172a")       # Slate 900
    c_secondary = colors.HexColor("#0284c7")     # Sky 600
    c_accent = colors.HexColor("#0ea5e9")        # Sky 500
    c_dark = colors.HexColor("#1e293b")          # Slate 800
    c_light_bg = colors.HexColor("#f8fafc")      # Slate 50
    c_callout_bg = colors.HexColor("#f0f9ff")    # Sky 50
    c_callout_border = colors.HexColor("#38bdf8")# Sky 400
    c_text = colors.HexColor("#334155")          # Slate 700
    c_emerald = colors.HexColor("#059669")       # Emerald 600

    # Typography Styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=22,
        leading=26,
        textColor=c_primary,
        spaceAfter=4
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10.5,
        leading=14.5,
        textColor=c_secondary,
        spaceAfter=12
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=12,
        leading=16,
        textColor=c_primary,
        spaceBefore=14,
        spaceAfter=5,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=9.5,
        leading=13.5,
        textColor=c_secondary,
        spaceBefore=8,
        spaceAfter=3,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=12,
        textColor=c_text,
        spaceAfter=4
    )

    bullet_style = ParagraphStyle(
        'Bullet_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=12,
        textColor=c_text,
        leftIndent=14,
        firstLineIndent=-10,
        spaceAfter=2.5
    )

    callout_style = ParagraphStyle(
        'Callout_Text',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8.2,
        leading=12,
        textColor=colors.HexColor("#0369a1")
    )

    table_header_style = ParagraphStyle(
        'TableHeader',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.8,
        leading=10.5,
        textColor=colors.white
    )

    table_cell_style = ParagraphStyle(
        'TableCell',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=7.5,
        leading=10.2,
        textColor=c_text
    )

    table_cell_bold = ParagraphStyle(
        'TableCellBold',
        parent=styles['Normal'],
        fontName='Helvetica-Bold',
        fontSize=7.5,
        leading=10.2,
        textColor=c_primary
    )

    meta_val_style = ParagraphStyle(
        'MetaVal',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=8,
        leading=11,
        textColor=c_primary
    )

    story = []

    # =========================================================================
    # TITLE & METADATA BLOCK
    # =========================================================================
    story.append(Paragraph("AI COURSE & VIDEO PLATFORM", title_style))
    story.append(Paragraph("Complete Technical Documentation, Multi-Agent Architecture, Video Engine & Audio Synchronization", subtitle_style))

    meta_data = [
        [
            Paragraph("<b>PLATFORM:</b> Autonomous AI Educational Course Studio", meta_val_style),
            Paragraph("<b>FULL STACK:</b> Next.js 16, React 19, FastAPI, Remotion, Celery", meta_val_style),
        ],
        [
            Paragraph("<b>INFERENCE:</b> Groq Cloud (openai/gpt-oss-120b & 20b)", meta_val_style),
            Paragraph("<b>VECTOR RAG:</b> ChromaDB + Google Gemini Embeddings", meta_val_style),
        ],
        [
            Paragraph("<b>VOICE SYNTHESIS:</b> Microsoft Edge Neural TTS (Guy)", meta_val_style),
            Paragraph("<b>TASK QUEUE:</b> Redis 8 + Celery Worker (with FastAPI fallback)", meta_val_style),
        ]
    ]
    meta_table = Table(meta_data, colWidths=[printable_width * 0.5, printable_width * 0.5])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f1f5f9")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
        ('LEFTPADDING', (0,0), (-1,-1), 8),
        ('RIGHTPADDING', (0,0), (-1,-1), 8),
    ]))
    story.append(meta_table)
    story.append(Spacer(1, 8))

    # =========================================================================
    # 1. WHAT THE PROJECT IS
    # =========================================================================
    story.append(Paragraph("1. Project Overview & Core Vision (What is the Project?)", h1_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    story.append(Paragraph(
        "The <b>AI Course Platform</b> is an automated educational platform that turns any user-entered topic "
        "(e.g., <i>'Binary Search'</i>, <i>'TCP/IP Protocol'</i>, <i>'Gradient Descent'</i>, or <i>'Transformer Attention'</i>) "
        "into a complete, multi-modal course module in seconds. Instead of simple text output, the platform coordinates "
        "multiple specialized AI agents, neural voiceover synthesis, vector retrieval, and a programmatic React video engine to produce:",
        body_style
    ))

    features = [
        "<b>Structured Educational Topic Lecture:</b> Formatted in clean Markdown with real-world analogies, step-by-step mechanics, architecture tables, and concrete code/data walkthroughs.",
        "<b>Automated Fact-Verification Badge:</b> AI claim extraction and parallel multi-claim validation that scores factual accuracy (0-100%) against authoritative computer science truth.",
        "<b>Interactive Knowledge Check (Quiz):</b> Multiple-choice conceptual questions with instant feedback, answer keys, and pedagogical rationale explanations.",
        "<b>24/7 Contextual AI Tutor Chatbot:</b> A slide-out conversational drawer where students can ask follow-up questions, grounded in vector-retrieved course knowledge via RAG.",
        "<b>Broadcast-Quality 1080p Animated Video:</b> Programmatic motion graphics, dynamic diagram animations (state machines, layer stacks, pipelines, memory ribbons), lower-third captions, and synchronized neural voiceover narration (~2 minutes, 8 comprehensive scenes)."
    ]
    for f in features:
        story.append(Paragraph(f"&bull; {f}", bullet_style))
    
    story.append(Spacer(1, 8))

    # =========================================================================
    # 2. AI MODELS USED
    # =========================================================================
    story.append(Paragraph("2. AI Models & Speech Engines Used", h1_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    models_table = [
        [Paragraph("Model / Service", table_header_style), Paragraph("Provider / Runtime", table_header_style), Paragraph("Platform Role", table_header_style), Paragraph("Key Advantage / Why Chosen", table_header_style)],
        [
            Paragraph("<b>openai/gpt-oss-120b</b>", table_cell_bold),
            Paragraph("Groq Cloud (LPU)", table_cell_style),
            Paragraph("Curriculum generation, video script writing, visual scene director, and AI tutor chatbot.", table_cell_style),
            Paragraph("300+ tokens/sec throughput on Groq LPU silicon; reliable JSON schema outputs without stalls.", table_cell_style)
        ],
        [
            Paragraph("<b>openai/gpt-oss-20b</b>", table_cell_bold),
            Paragraph("Groq Cloud (LPU)", table_cell_style),
            Paragraph("Fact verification agent (evaluates individual factual assertions in parallel).", table_cell_style),
            Paragraph("Ultra-fast sub-second responses; allows verifying 4 claims in under 1.5 seconds.", table_cell_style)
        ],
        [
            Paragraph("<b>gemini-embedding-2-preview</b>", table_cell_bold),
            Paragraph("Google Gemini API", table_cell_style),
            Paragraph("Dense semantic vectorization of PDF textbook chunks & semantic Q&A cache.", table_cell_style),
            Paragraph("768-dimensional high-quality semantic representations for accurate cosine similarity search.", table_cell_style)
        ],
        [
            Paragraph("<b>en-US-GuyNeural</b>", table_cell_bold),
            Paragraph("Microsoft Edge TTS", table_cell_style),
            Paragraph("Narrates conversational scene voiceover for animated MP4 videos.", table_cell_style),
            Paragraph("Warm, engaging educator tone, zero robotic cadence, and completely free of per-character charges.", table_cell_style)
        ]
    ]
    t_models = Table(models_table, colWidths=[printable_width * 0.23, printable_width * 0.18, printable_width * 0.32, printable_width * 0.27])
    t_models.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_light_bg]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_models)
    story.append(Spacer(1, 8))

    # =========================================================================
    # 3. LIBRARIES & TECHNOLOGIES
    # =========================================================================
    story.append(Paragraph("3. Libraries & Technology Stack Inventory", h1_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    libs_table = [
        [Paragraph("Layer", table_header_style), Paragraph("Key Libraries / Packages", table_header_style), Paragraph("Operational Function", table_header_style)],
        [
            Paragraph("<b>Backend API & DB</b>", table_cell_bold),
            Paragraph("FastAPI, Uvicorn, SQLAlchemy, Psycopg2-binary, Pydantic v2", table_cell_style),
            Paragraph("High-performance asynchronous REST API, relational PostgreSQL ORM mapping, schema validation, and video file serving via StaticFiles mount.", table_cell_style)
        ],
        [
            Paragraph("<b>Async Task Queue</b>", table_cell_bold),
            Paragraph("Celery 5.6, Redis 8, Kombu, Billiard", table_cell_style),
            Paragraph("Distributed background task orchestration for multi-stage video generation; stores live progress % and step status for frontend polling.", table_cell_style)
        ],
        [
            Paragraph("<b>RAG & Vector Storage</b>", table_cell_bold),
            Paragraph("ChromaDB 0.6.3, LangChain, PyPDFLoader, RecursiveCharacterTextSplitter", table_cell_style),
            Paragraph("Embedded vector store with custom ONNX bypass; PDF textbook ingestion with 500-character chunks, 50-character overlap, and metadata tagging.", table_cell_style)
        ],
        [
            Paragraph("<b>Speech & Audio</b>", table_cell_bold),
            Paragraph("edge-tts, Mutagen 1.48 (MP3 introspection), Asyncio", table_cell_style),
            Paragraph("Parallel neural audio synthesis and centisecond-accurate audio duration measurement to calculate frame bounds.", table_cell_style)
        ],
        [
            Paragraph("<b>Video Engine</b>", table_cell_bold),
            Paragraph("Remotion 4.0, @remotion/cli, React 19, TypeScript", table_cell_style),
            Paragraph("Programmatic video rendering at 1080p @ 30 FPS; headless Chromium execution with ANGLE GPU acceleration.", table_cell_style)
        ],
        [
            Paragraph("<b>Frontend Web App</b>", table_cell_bold),
            Paragraph("Next.js 16, React 19, Tailwind CSS v4, Clerk Auth, react-markdown, remark-gfm", table_cell_style),
            Paragraph("App Router, authenticated dashboard, live polling progress bar, video player cinema, Markdown lecture with copyable code blocks, and AI chat drawer.", table_cell_style)
        ]
    ]
    t_libs = Table(libs_table, colWidths=[printable_width * 0.20, printable_width * 0.35, printable_width * 0.45])
    t_libs.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_dark),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_light_bg]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('TOPPADDING', (0,0), (-1,-1), 3.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3.5),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_libs)
    story.append(Spacer(1, 8))

    # =========================================================================
    # 4. MULTI-AGENT ARCHITECTURE & DOMAIN-AWARE DEPTH
    # =========================================================================
    story.append(Paragraph("4. Multi-Agent Workflows & Domain-Aware Topic Depth", h1_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    story.append(Paragraph(
        "<b>Autonomous Depth Determination:</b> Per faculty recommendations, the platform does not force students "
        "to manually select difficulty modes (Beginner/Intermediate/Advanced). Instead, the AI autonomously evaluates the "
        "true domain depth of the topic (e.g. Algorithmic, Networking, AI/ML, or Distributed Systems) and produces a comprehensive, "
        "production-grade 8-scene animated video (~2 minutes duration) with rigorous step-by-step breakdowns.",
        body_style
    ))

    agents_list = [
        "<b>1. TopicAgent (<code>topic_agent.py</code>):</b> Drafts comprehensive lecture material, learning objectives, multi-stage explanations, comparison tables, code/data traces, and natural conversational video narration scripts.",
        "<b>2. ClaimExtractor (<code>claim_extractor.py</code>):</b> Isolates 3 to 4 core factual propositions defining the algorithms, protocols, or invariant rules, stripping away analogies and opinions.",
        "<b>3. VerificationAgent (<code>verification_agent.py</code>):</b> Scientific auditor validating extracted claims concurrently via <code>ThreadPoolExecutor</code> against authoritative computer science truth, scoring factuality (0-100%).",
        "<b>4. VisualPlannerAgent (<code>visual_planner_agent.py</code>):</b> Automated video director converting video scripts into domain-aligned 8-scene blueprints with visual types, data payloads, and pacing.",
        "<b>5. ChatAgent (<code>chat_agent.py</code>):</b> Context-aware AI tutor answering student questions using ChromaDB RAG retrieval."
    ]
    for a in agents_list:
        story.append(Paragraph(f"&bull; {a}", bullet_style))

    story.append(Spacer(1, 8))

    # =========================================================================
    # 5. HOW VIDEO IS GENERATED & HOW SCENES MAP TO AUDIO (DEEP DIVE IN SIMPLE WORDS)
    # =========================================================================
    story.append(Paragraph("5. How Video is Generated & How Scenes Map to Audio (In Simple Language)", h1_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    story.append(Paragraph(
        "<b>The Problem with AI Video:</b> If an AI voice speaks for 12 seconds but the slide animation only lasts 8 seconds, "
        "the scene abruptly cuts off while the narrator is still talking. Conversely, if the slide lasts 15 seconds, there is awkward dead silence. "
        "Our platform solves this with a <b>dynamic, duration-driven synchronization pipeline</b>:",
        body_style
    ))

    sync_steps = [
        "<b>Step 1: Visual Blueprint Planning:</b> The <code>VisualPlannerAgent</code> divides the lesson into 8 discrete scenes. Each scene has an assigned visual component (e.g. <code>array_memory</code>, <code>flow_steps</code>, <code>comparison</code>), a structured data payload, and a spoken <code>narration</code> sentence.",
        "<b>Step 2: Parallel Neural Voiceover Synthesis:</b> The backend calls Microsoft Edge Neural TTS (<code>edge-tts</code>) asynchronously using Python's <code>asyncio.gather</code>. All scene audio files (<code>narration_topic_scene_1.mp3</code>, etc.) are generated simultaneously in parallel in under 2 seconds.",
        "<b>Step 3: Exact Audio Length Measurement (Mutagen):</b> The server inspects each physical MP3 file using the Python <code>mutagen.mp3.MP3</code> library. Rather than guessing, it measures the exact real-world duration down to the millisecond (e.g. Scene 1 = 8.42s, Scene 2 = 12.18s).",
        "<b>Step 4: Continuous Timeline & Breathing Buffer:</b> To keep speech from sounding rushed, the system adds a <b>+0.4 second safety buffer</b> (<code>scene_duration = max(3.0, duration + 0.4)</code>). It then chains the timestamps sequentially: Scene 1 runs from 0.0s to 8.82s; Scene 2 runs from 8.82s to 21.40s, and so forth.",
        "<b>Step 5: Remotion Sequence & Frame Lockstep (30 FPS):</b> Remotion converts seconds to frames: <code>startFrame = Math.round(start_time * 30)</code>, <code>durationInFrames = Math.round(duration * 30)</code>. Inside Remotion's <code>Root.tsx</code>, each scene is wrapped in a <code>&lt;Sequence from={startFrame} durationInFrames={durationInFrames}&gt;</code> container holding BOTH the visual component (<code>&lt;SceneRenderer /&gt;</code>) and the audio track (<code>&lt;Audio /&gt;</code>). Because both are locked inside the exact same frame boundary, visual animations and spoken voiceover start and stop in 100% lockstep!",
        "<b>Step 6: Dynamic Video Duration (calculateMetadata):</b> Remotion checks the final scene's end time, dynamically sizing the entire composition. No black screens, no dead silence, no premature cutoffs."
    ]
    for s in sync_steps:
        story.append(Paragraph(f"&bull; {s}", bullet_style))

    story.append(Spacer(1, 8))

    # =========================================================================
    # 6. COMPLETE VISUAL COMPONENT LIBRARY
    # =========================================================================
    story.append(Paragraph("6. Supported Visual Scene Types in Remotion Visual Library", h1_style))
    story.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    vis_data = [
        [Paragraph("Visual Type Name", table_header_style), Paragraph("Component", table_header_style), Paragraph("Visual Graphic & Animation Mechanics", table_header_style)],
        [
            Paragraph("<code>array_memory</code>", table_cell_bold),
            Paragraph("ArrayMemoryVisual", table_cell_style),
            Paragraph("Contiguous memory boxes with hexadecimal addresses (0x1000..), index numbers, and animated Low/Mid/High pointers for Binary Search.", table_cell_style)
        ],
        [
            Paragraph("<code>tree_structure</code>", table_cell_bold),
            Paragraph("TreeStructureVisual", table_cell_style),
            Paragraph("Hierarchical SVG node diagrams with connecting branches and branch pruning highlights for Decision Trees, BST, and Heaps.", table_cell_style)
        ],
        [
            Paragraph("<code>system_pipeline</code>", table_cell_bold),
            Paragraph("SystemPipelineVisual", table_cell_style),
            Paragraph("Universal multi-stage pipeline with connected nodes, pulsing active stage, icon badges, and status pills (e.g. Execution Lifecycle, Data Pipeline).", table_cell_style)
        ],
        [
            Paragraph("<code>layer_stack</code>", table_cell_bold),
            Paragraph("LayerStackVisual", table_cell_style),
            Paragraph("Vertical tiered architecture with animated focus highlights and encapsulation arrows (e.g. OSI 7-Layer Model, TCP/IP 4-Layer Stack).", table_cell_style)
        ],
        [
            Paragraph("<code>genai_transformer</code>", table_cell_bold),
            Paragraph("GenAITransformerVisual", table_cell_style),
            Paragraph("Token embedding ribbon, multi-head self-attention heat matrix, and next-token probability bars for LLM lectures.", table_cell_style)
        ],
        [
            Paragraph("<code>agentic_loop</code>", table_cell_bold),
            Paragraph("AgenticLoopVisual", table_cell_style),
            Paragraph("Autonomous 4-stage ReAct cyclical loop (Perceive -> Plan -> Act -> Reflect) with glowing active state badges.", table_cell_style)
        ],
        [
            Paragraph("<code>concept_network</code>", table_cell_bold),
            Paragraph("ConceptNetworkVisual", table_cell_style),
            Paragraph("Universal concept knowledge graph showing interconnected core nodes with dynamic SVG relationship lines.", table_cell_style)
        ],
        [
            Paragraph("<code>cycle_loop</code>", table_cell_bold),
            Paragraph("CycleLoopVisual", table_cell_style),
            Paragraph("Circular loop diagram showing continuous feedback (e.g. Handshakes, Loop Invariants, Event Loops).", table_cell_style)
        ],
        [
            Paragraph("<code>comparison</code>", table_cell_bold),
            Paragraph("ComparisonScene", table_cell_style),
            Paragraph("Side-by-side split cards contrasting [Suboptimal/Naive] vs [Optimal/Sliding-Window] approaches with distinct border cues.", table_cell_style)
        ],
        [
            Paragraph("<code>comparison_matrix</code>", table_cell_bold),
            Paragraph("ComparisonMatrixVisual", table_cell_style),
            Paragraph("Comprehensive complexity or feature matrix comparing performance across rows (e.g. Time/Space complexity, Protocol features).", table_cell_style)
        ],
        [
            Paragraph("<code>flow_steps</code>", table_cell_bold),
            Paragraph("FlowStepsScene", table_cell_style),
            Paragraph("3-column glassmorphic cards breaking down foundational workflows into Stage 1, Stage 2, and Stage 3.", table_cell_style)
        ],
        [
            Paragraph("<code>code_snippet</code>", table_cell_bold),
            Paragraph("CodeSnippetScene", table_cell_style),
            Paragraph("Dark-mode macOS IDE window with colored action dots, syntax styling, and clean algorithm implementations.", table_cell_style)
        ],
        [
            Paragraph("<code>title_card</code>", table_cell_bold),
            Paragraph("TitleCardScene", table_cell_style),
            Paragraph("Cinematic hero title card with cosmic radial glows, floating blur orbs, and high-retention intuition hook.", table_cell_style)
        ],
        [
            Paragraph("<code>text_bullets</code>", table_cell_bold),
            Paragraph("TextBulletsScene", table_cell_style),
            Paragraph("Final takeaway summary with glowing star bullets (*) on elevated glass cards.", table_cell_style)
        ]
    ]
    t_vis = Table(vis_data, colWidths=[printable_width * 0.22, printable_width * 0.25, printable_width * 0.53])
    t_vis.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), c_primary),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('VALIGN', (0,0), (-1,-1), 'TOP'),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, c_light_bg]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
        ('LEFTPADDING', (0,0), (-1,-1), 5),
        ('RIGHTPADDING', (0,0), (-1,-1), 5),
    ]))
    story.append(t_vis)
    story.append(Spacer(1, 8))

    # =========================================================================
    # 7. HOW TO RUN THE PLATFORM LOCALLY
    # =========================================================================
    summary_block = []
    summary_block.append(Paragraph("7. How to Run the Platform Locally", h1_style))
    summary_block.append(HRFlowable(width="100%", thickness=1.2, color=c_secondary, spaceBefore=1, spaceAfter=5))

    summary_block.append(Paragraph(
        "A single batch script (<code>start_platform.bat</code>) launches the entire full-stack ecosystem in separate windows:<br/>"
        "&bull; <b>Redis:</b> <code>docker run -d --name redis-server -p 6379:6379 redis:alpine</code><br/>"
        "&bull; <b>FastAPI Backend:</b> <code>uvicorn main:app --reload --port 8000</code><br/>"
        "&bull; <b>Celery Background Worker:</b> <code>celery -A celery_app worker --loglevel=info -P solo</code><br/>"
        "&bull; <b>Next.js Frontend:</b> <code>npm run dev</code> on Port 3000.<br/>"
        "<br/><b>Web Application URLs:</b><br/>"
        "&bull; Web Dashboard: <code>http://localhost:3000</code><br/>"
        "&bull; Backend API & Interactive Swagger Docs: <code>http://localhost:8000/docs</code>",
        body_style
    ))
    story.append(KeepTogether(summary_block))

    # Build PDF with NumberedCanvas
    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"[PDF EXPORT] Documentation PDF successfully created at: {output_path}")

if __name__ == "__main__":
    downloads_dir = os.path.expanduser("~/Downloads")
    if not os.path.exists(downloads_dir):
        os.makedirs(downloads_dir, exist_ok=True)
    
    target_pdf = os.path.join(downloads_dir, "AI_Course_Platform_Documentation.pdf")
    generate_pdf(target_pdf)
