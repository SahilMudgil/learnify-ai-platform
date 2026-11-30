import os
import sys
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_ALIGN_VERTICAL
from docx.oxml import parse_xml, OxmlElement
from docx.oxml.ns import nsdecls, qn

from pptx import Presentation
from pptx.util import Inches as PptInches, Pt as PptPt
from pptx.dml.color import RGBColor as PptRGBColor
from pptx.enum.text import PP_ALIGN
from pptx.enum.shapes import MSO_SHAPE

DOWNLOADS_DIR = os.path.join(os.path.expanduser("~"), "Downloads")
DOCX_PATH = os.path.join(DOWNLOADS_DIR, "AI_Adaptive_Course_Platform_Complete_Architecture_Document.docx")
PPTX_PATH = os.path.join(DOWNLOADS_DIR, "AI_Adaptive_Course_Platform_Presentation.pptx")

print(f"Target Word Document: {DOCX_PATH}")
print(f"Target PowerPoint Deck: {PPTX_PATH}")

# ==============================================================================
# PART 1: GENERATE COMPREHENSIVE WORD DOCUMENT (.DOCX)
# ==============================================================================
def set_cell_background(cell, hex_color):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{hex_color}"/>')
    tcPr.append(shd)

def set_cell_margins(cell, top=120, bottom=120, left=160, right=160):
    tcPr = cell._tc.get_or_add_tcPr()
    tcMar = parse_xml(f'''
        <w:tcMar {nsdecls("w")}>
            <w:top w:w="{top}" w:type="dxa"/>
            <w:bottom w:w="{bottom}" w:type="dxa"/>
            <w:left w:w="{left}" w:type="dxa"/>
            <w:right w:w="{right}" w:type="dxa"/>
        </w:tcMar>
    ''')
    tcPr.append(tcMar)

def add_callout(doc, title, text, border_color="38bdf8", bg_color="f0fdf4"):
    tbl = doc.add_table(rows=1, cols=1)
    tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    tbl.autofit = False
    tbl.columns[0].width = Inches(6.5)
    cell = tbl.cell(0, 0)
    set_cell_background(cell, bg_color)
    set_cell_margins(cell, top=140, bottom=140, left=200, right=200)
    
    # Left border
    tcPr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(f'''
        <w:tcBorders {nsdecls("w")}>
            <w:left w:val="single" w:sz="36" w:space="0" w:color="{border_color}"/>
            <w:top w:val="none"/>
            <w:right w:val="none"/>
            <w:bottom w:val="none"/>
        </w:tcBorders>
    ''')
    tcPr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(4)
    run_t = p.add_run(f"📌 {title}\n")
    run_t.bold = True
    run_t.font.name = "Arial"
    run_t.font.size = Pt(11)
    run_t.font.color.rgb = RGBColor(15, 23, 42)
    
    run_b = p.add_run(text)
    run_b.font.name = "Arial"
    run_b.font.size = Pt(10)
    run_b.font.color.rgb = RGBColor(51, 65, 85)
    doc.add_paragraph()

def build_word_document():
    doc = Document()
    
    # Page setup
    sections = doc.sections
    for s in sections:
        s.top_margin = Inches(1.0)
        s.bottom_margin = Inches(1.0)
        s.left_margin = Inches(1.0)
        s.right_margin = Inches(1.0)

    # Styles
    title_p = doc.add_paragraph()
    title_p.paragraph_format.space_before = Pt(20)
    title_p.paragraph_format.space_after = Pt(4)
    title_run = title_p.add_run("AI Adaptive Course & Video Platform")
    title_run.font.name = "Arial"
    title_run.font.size = Pt(28)
    title_run.bold = True
    title_run.font.color.rgb = RGBColor(15, 23, 42) # Dark Slate

    sub_p = doc.add_paragraph()
    sub_p.paragraph_format.space_before = Pt(0)
    sub_p.paragraph_format.space_after = Pt(18)
    sub_run = sub_p.add_run("Complete System Architecture, Pipeline Specifications, Multi-Subject Pedagogy & Engineering Roadmap")
    sub_run.font.name = "Arial"
    sub_run.font.size = Pt(14)
    sub_run.font.color.rgb = RGBColor(56, 189, 248) # Cyan

    # Metadata table
    meta_tbl = doc.add_table(rows=4, cols=2)
    meta_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    meta_tbl.columns[0].width = Inches(2.2)
    meta_tbl.columns[1].width = Inches(4.3)
    meta_data = [
        ("Project Name:", "AI Adaptive Learning Platform (Autonomous Course & 1080p Video Studio)"),
        ("Version & Architecture:", "Release 2.0 (Multi-Subject Adaptive Video Engine)"),
        ("Target Domains:", "Machine Learning, Computer Networks, DBMS, Data Structures & Algorithms"),
        ("Target Deployment:", "Full Stack (Next.js 14, FastAPI, Celery, Redis, ChromaDB, Remotion)")
    ]
    for i, (k, v) in enumerate(meta_data):
        c0, c1 = meta_tbl.cell(i, 0), meta_tbl.cell(i, 1)
        set_cell_background(c0, "f8fafc")
        set_cell_background(c1, "f8fafc")
        set_cell_margins(c0, top=60, bottom=60, left=100, right=100)
        set_cell_margins(c1, top=60, bottom=60, left=100, right=100)
        p0 = c0.paragraphs[0]
        r0 = p0.add_run(k)
        r0.bold = True
        r0.font.size = Pt(9.5)
        p1 = c1.paragraphs[0]
        r1 = p1.add_run(v)
        r1.font.size = Pt(9.5)
    doc.add_paragraph()

    # SECTION 1: EXECUTIVE SUMMARY
    h1 = doc.add_heading("1. Executive Summary & Vision", level=1)
    p = doc.add_paragraph(
        "The AI Adaptive Course Platform is a state-of-the-art educational engine designed to autonomously generate "
        "comprehensive, academically rigorous course modules and fully animated, broadcast-quality educational videos. "
        "Unlike traditional video generators that produce generic slide decks or static bullet-point presentations, "
        "this platform combines Retrieval-Augmented Generation (RAG) over authoritative textbooks, automated factual "
        "verification, neural voiceover synthesis, and programmatic Remotion video rendering with domain-specific "
        "visual architectures."
    )
    p = doc.add_paragraph(
        "A critical breakthrough achieved in Version 2.0 is the elimination of homogeneous video formats. Previously, "
        "all educational videos defaulted to Computer Networks layer-stack visualizations. In Version 2.0, each subject domain "
        "— Machine Learning, Database Management Systems, Data Structures & Algorithms, and Computer Networks — possesses "
        "its own distinctive pedagogical blueprint, rendering customized visual components including decision trees, B-trees, "
        "active pointer memory ribbons, SQL schemas, and protocol encapsulation streams."
    )

    # SECTION 2: HIGH-LEVEL ARCHITECTURE
    h1 = doc.add_heading("2. System Architecture & Topology", level=1)
    doc.add_paragraph(
        "The system employs a decoupled, asynchronous microservices-inspired architecture designed for high scalability, "
        "zero UI blocking during heavy video rendering, and zero-loss local RAG retrieval."
    )
    
    add_callout(doc, "High-Level Architecture Topology", 
        "1. Web Client (Next.js 14): Interactive Studio Dashboard & Video Player (Port 3000)\n"
        "2. API Gateway (FastAPI): REST Endpoints, Job Dispatcher & Course Catalog (Port 8000)\n"
        "3. Distributed Task Queue (Celery + Redis): Solo worker executing multi-phase video pipelines\n"
        "4. Knowledge Engine (ChromaDB + Gemini): Vector storage with 135 textbook chunks\n"
        "5. Motion Video Engine (Remotion 4.0): Headless Chromium generating 1080p/720p 30fps MP4\n"
        "6. Relational Database (PostgreSQL): Lessons, Quizzes, Transcripts, and Video Mount Records",
        border_color="0284c7", bg_color="f0f9ff"
    )

    # Architecture Breakdown Table
    arch_tbl = doc.add_table(rows=7, cols=3)
    arch_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    arch_tbl.columns[0].width = Inches(1.8)
    arch_tbl.columns[1].width = Inches(2.2)
    arch_tbl.columns[2].width = Inches(2.5)
    headers = ["Subsystem", "Technologies", "Core Responsibilities"]
    for j, h in enumerate(headers):
        cell = arch_tbl.cell(0, j)
        set_cell_background(cell, "0f172a")
        set_cell_margins(cell, top=100, bottom=100, left=100, right=100)
        p = cell.paragraphs[0]
        r = p.add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)
        r.font.size = Pt(10)

    rows_data = [
        ("Frontend Web Studio", "Next.js 14, React 19, Tailwind CSS, Lucide, Remotion Player", "Live dashboard, search studio, progress polling, dynamic video playback, interactive quiz modal."),
        ("Backend Gateway", "FastAPI, Python 3.10+, Uvicorn, SQLAlchemy", "API routes, input sanitization, background task dispatching, polling status manager."),
        ("Task Queue Broker", "Celery 5.3+, Redis (Docker container on port 6379)", "Asynchronous job lifecycle, polling status updates (0-100%), fault-tolerant worker execution."),
        ("RAG Knowledge Base", "ChromaDB, Google Gemini Embeddings (gemini-embedding-2-preview)", "Stores 135 modular chunks from 10 textbooks across ML, CN, DBMS, DSA with cosine similarity search."),
        ("AI Fact Verification", "Groq (openai/gpt-oss-120b), Tavily Web Fallback", "Extracts testable factual claims, cross-references sources, appends accuracy badges."),
        ("Video Render Engine", "Remotion 4.0, React 19, Headless Chromium, ANGLE GPU", "Turns 8-scene JSON blueprints into 30fps MP4 video with synchronized audio and motion graphics.")
    ]

    for i, row in enumerate(rows_data):
        for j, val in enumerate(row):
            cell = arch_tbl.cell(i + 1, j)
            set_cell_background(cell, "f8fafc" if i % 2 == 0 else "ffffff")
            set_cell_margins(cell, top=80, bottom=80, left=100, right=100)
            p = cell.paragraphs[0]
            r = p.add_run(val)
            r.font.size = Pt(9)
            if j == 0:
                r.bold = True
    doc.add_paragraph()

    # SECTION 3: THE 8-STAGE END-TO-END WORKFLOW PIPELINE
    h1 = doc.add_heading("3. The 8-Stage End-to-End Workflow Pipeline", level=1)
    doc.add_paragraph(
        "When a user enters a topic (e.g. 'Random Forest Algorithm' or 'Database Normalization 1NF to BCNF'), "
        "the system executes an autonomous 8-stage production pipeline:"
    )

    steps = [
        ("Stage 1: Topic Sanitization & Domain Classification", 
         "The topic is sanitized via regex (e.g. stripping 'explain me' or question marks) and passed through detect_domain() "
         "to identify whether it belongs to ml_trees, ml_regression, ml_deep_learning, dbms_normalization, dbms_transactions, "
         "dsa_binary_search, dsa_sorting, dsa_recursion, dsa_tree_graph, or networking."),
        
        ("Stage 2: Hybrid RAG Knowledge Retrieval", 
         "The RAG engine queries the local ChromaDB vector store. If relevant chunks exist within the 10 indexed textbooks, "
         "authoritative context (with document names and page numbers) is retrieved. If not found, it seamlessly falls back to Tavily Web Search."),
        
        ("Stage 3: Pedagogical Lesson Content Generation", 
         "Groq (openai/gpt-oss-120b) generates a comprehensive markdown lesson tailored to the detected subject domain. "
         "The explanation contains Core Intuition, Mathematical Formulation, Algorithmic State Transitions or Schema DDL, "
         "Concept Comparison Tables, and Common Pitfalls."),
        
        ("Stage 4: Automated Claim Extraction & Fact Verification", 
         "The verification agent extracts factual claims, assesses their semantic consistency against verified knowledge, "
         "and generates a factual accuracy score (e.g. 96%) badge embedded directly into the lesson text."),
        
        ("Stage 5: Visual Scene Blueprint Formulation", 
         "The visual planner transforms the topic and video script into an 8-scene animated video blueprint. "
         "Each scene defines scene_id, start_time, end_time, visual_type, visual_data payload, text overlay, and narration script."),
        
        ("Stage 6: Neural TTS Synthesis & Cadence Synchronization", 
         "Edge TTS generates natural human-like voiceover audio (using en-US-ChristopherNeural). Mutagen measures the exact "
         "audio duration to the millisecond, automatically adjusting each scene's start_time and end_time for perfect audiovisual sync."),
        
        ("Stage 7: Programmatic Remotion Video Rendering", 
         "Remotion compiles the scene data, renders the motion graphics in headless Chromium at 30fps with hardware GPU acceleration, "
         "and encodes the final 1080p/720p MP4 with multiplexed audio."),
        
        ("Stage 8: Database Mount & Client Delivery", 
         "The completed lesson, rich content, summary, interactive quizzes, video URL, and source citations are saved to PostgreSQL. "
         "The Next.js client status poller detects completion and renders the full interactive dashboard.")
    ]

    for title, desc in steps:
        p = doc.add_paragraph()
        p.paragraph_format.space_before = Pt(4)
        p.paragraph_format.space_after = Pt(4)
        r_t = p.add_run(f"• {title}: ")
        r_t.bold = True
        r_t.font.color.rgb = RGBColor(15, 23, 42)
        r_d = p.add_run(desc)
        r_d.font.color.rgb = RGBColor(51, 65, 85)

    doc.add_paragraph()

    # SECTION 4: THE 4 SUBJECT ARCHITECTURES
    h1 = doc.add_heading("4. Subject-Specific Pedagogical & Video Architectures", level=1)
    doc.add_paragraph(
        "To ensure educational variety, the video engine renders 4 completely unique visual structures based on the subject:"
    )

    # Subject 1
    doc.add_heading("4.1 Machine Learning (Decision Trees, Random Forests, Regression)", level=2)
    doc.add_paragraph(
        "• Pedagogical Focus: Mathematical formulation, hypothesis space, cost function, residual error, and ensemble variance reduction.\n"
        "• Dedicated Visual Scene Sequence:\n"
        "   - Scene 1: [title_card] Problem Framing & Bias-Variance Trade-off\n"
        "   - Scene 2: [flow_steps] 3-Stage Splitting Strategy (Feature Cutoff, Gini/Entropy Minimization, Halting & Pruning)\n"
        "   - Scene 3: [tree_structure] Node Splitting Visualization showing Parent, Cutoff Condition, and Daughter Leaves with Purity\n"
        "   - Scene 4: [code_snippet] Clean Python Scikit-Learn RandomForestClassifier implementation\n"
        "   - Scene 5: [system_pipeline] Majority Voting Ensemble Pipeline (Bootstrap Sampling -> Parallel Trees -> Aggregate Vote)\n"
        "   - Scene 6: [comparison] Single Decision Tree (High Variance Overfitting) vs Random Forest (Averaged Low Variance Generalization)\n"
        "   - Scene 7: [comparison_matrix] Performance Profile Matrix (Bias, Variance, Interpretability, Training Speed)\n"
        "   - Scene 8: [text_bullets] Senior ML Production Invariants (Feature Subsampling sqrt(p), Out-of-Bag Validation)"
    )

    # Subject 2
    doc.add_heading("4.2 Database Management Systems (Normalization & Transactions)", level=2)
    doc.add_paragraph(
        "• Pedagogical Focus: Relational schema design, functional dependencies, schema anomalies (1NF-BCNF), and ACID concurrency.\n"
        "• Dedicated Visual Scene Sequence:\n"
        "   - Scene 1: [title_card] Relational Schema Design: Eliminating Insertion, Update & Deletion Anomalies\n"
        "   - Scene 2: [flow_steps] The 4 Stages of Normalization (1NF Atomic Cells, 2NF Partial Dependencies, 3NF Transitive, BCNF Superkey)\n"
        "   - Scene 3: [comparison] Unnormalized Anomaly-Ridden Table vs Decomposed Lossless Normalized Relations\n"
        "   - Scene 4: [code_snippet] Clean SQL DDL Schema with Normalized Tables, Primary Keys, Foreign Keys and Constraints\n"
        "   - Scene 5: [system_pipeline] Functional Dependency Decomposition Pipeline (Candidate Key -> Non-Key Isolation -> Schema Partition)\n"
        "   - Scene 6: [concept_network] Entity-Relationship & Functional Dependency Graph (X -> Y dependencies and prime keys)\n"
        "   - Scene 7: [comparison_matrix] Normal Form Anomaly Elimination Matrix (Redundancy, Lossless Join, Dependency Preservation)\n"
        "   - Scene 8: [text_bullets] Senior Database Engineering Invariants (Lossless Decomposition, ACID Logging, OLAP Denormalization)"
    )

    # Subject 3
    doc.add_heading("4.3 Data Structures & Algorithms (Binary Search, Sorting, Recursion)", level=2)
    doc.add_paragraph(
        "• Pedagogical Focus: Algorithmic invariants, pointer manipulation, divide-and-conquer, recurrence relations, and Big-O complexity.\n"
        "• Dedicated Visual Scene Sequence:\n"
        "   - Scene 1: [title_card] Algorithmic Problem Space & Asymptotic Logarithmic Efficiency O(log N)\n"
        "   - Scene 2: [array_memory] Interactive Memory Ribbon displaying array cells, memory offsets, and active Low, Mid, High pointers\n"
        "   - Scene 3: [flow_steps] Three-Stage Algorithmic Invariant (Boundary Setup, Midpoint Inspection, Search Space Halving)\n"
        "   - Scene 4: [code_snippet] Clean Python/C++ code preventing integer overflow: mid = low + (high - low) // 2\n"
        "   - Scene 5: [system_pipeline] Step-by-Step Halving Convergence Trace from N -> N/2 -> 1\n"
        "   - Scene 6: [comparison] Naive Linear Scan O(N) vs Logarithmic Binary Search O(log N)\n"
        "   - Scene 7: [comparison_matrix] Asymptotic Complexity Analysis Matrix (Best, Average, Worst Case Time & Auxiliary Space)\n"
        "   - Scene 8: [text_bullets] Senior Algorithmic Invariants (Pre-sorting prerequisite, Off-by-one guards, Monotonic Search Space)"
    )

    # Subject 4
    doc.add_heading("4.4 Computer Networks (OSI, TCP/IP, Handshakes & Protocols)", level=2)
    doc.add_paragraph(
        "• Pedagogical Focus: Layered protocol stacks, encapsulation headers, state handshakes (SYN, SYN-ACK, ACK), and sliding window flow control.\n"
        "• Dedicated Visual Scene Sequence:\n"
        "   - Scene 1: [title_card] Network Architecture: Reliable Transmission over Unreliable Physical Mediums\n"
        "   - Scene 2: [layer_stack] The Hierarchical Layer Stack (Application, Transport, Network, Data Link, Physical)\n"
        "   - Scene 3: [system_pipeline] Bit-Level Encapsulation Pipeline (Application Data -> TCP Segment -> IP Packet -> Ethernet Frame)\n"
        "   - Scene 4: [cycle_loop] TCP 3-Way Handshake State Transition Loop (SYN -> SYN-ACK -> ACK -> ESTABLISHED)\n"
        "   - Scene 5: [flow_steps] Sliding-Window Flow Control Mechanics (Advertised Window rwnd, Sequence Numbers, Cumulative ACKs)\n"
        "   - Scene 6: [comparison] Stop-and-Wait (Line Underutilization) vs Sliding-Window Flow Control (Full Line Rate Saturation)\n"
        "   - Scene 7: [comparison_matrix] Transport Protocol Trade-offs Matrix (TCP vs UDP: Overhead, Latency, Reliability, Congestion)\n"
        "   - Scene 8: [text_bullets] Senior Network Engineering Invariants (MTU Path Discovery, Ephemeral Ports, Socket Timeouts)"
    )

    doc.add_paragraph()

    # SECTION 5: KNOWLEDGE BASE INGESTION LOG (ALL 10 DOCUMENTS)
    h1 = doc.add_heading("5. ChromaDB Knowledge Base Ingestion Log (All 10 Textbooks)", level=1)
    doc.add_paragraph(
        "All 10 user-provided textbooks and guides have been thoroughly chunked, embedded via Google Gemini "
        "(gemini-embedding-2-preview), and indexed into ChromaDB with zero loss of content:"
    )

    kb_tbl = doc.add_table(rows=11, cols=4)
    kb_tbl.alignment = WD_TABLE_ALIGNMENT.CENTER
    kb_tbl.columns[0].width = Inches(0.6)
    kb_tbl.columns[1].width = Inches(2.2)
    kb_tbl.columns[2].width = Inches(1.5)
    kb_tbl.columns[3].width = Inches(2.2)

    kb_headers = ["#", "Document Name", "Subject", "Key Concepts Ingested"]
    for j, h in enumerate(kb_headers):
        cell = kb_tbl.cell(0, j)
        set_cell_background(cell, "0f172a")
        set_cell_margins(cell, top=100, bottom=100, left=80, right=80)
        p = cell.paragraphs[0]
        r = p.add_run(h)
        r.bold = True
        r.font.color.rgb = RGBColor(255, 255, 255)
        r.font.size = Pt(9.5)

    kb_rows = [
        ("1", "ml_random_forest_introduction.pdf", "Machine Learning", "Random Forest ensembles, Decision tree bagging, Gini impurity, Out-of-Bag (OOB) error estimation."),
        ("2", "ml_dan_roth_decision_trees.pdf", "Machine Learning", "Dan Roth CS446 lecture notes: ID3 algorithm, Information Gain, Entropy, Occam's Razor, Tree Pruning."),
        ("3", "ml_supervised_learning_erm_theory.pdf", "Machine Learning", "Empirical Risk Minimization (ERM), Generalization bounds, Hypothesis space complexity, Loss minimization."),
        ("4", "ml_stanford_cme250_regression.pdf", "Machine Learning", "Stanford CME 250: OLS Linear Regression, Normal Equations, Log-Loss Logistic Regression, Sigmoid, Odds."),
        ("5", "cn_reference_models_in_computer_networks.pdf", "Computer Networks", "OSI 7-layer reference model, TCP/IP 4-layer model, encapsulation, port numbers, data link framing."),
        ("6", "cn_tcp_handshake_snmp_packet_capture.pdf", "Computer Networks", "TCP 3-way handshake (SYN, SYN-ACK, ACK), sliding window flow control, SNMP architecture, Wireshark traces."),
        ("7", "dbms_unit4_normalization.pdf", "DBMS", "Unit 4 Normalization: Insertion/Update/Deletion anomalies, 1NF atomic cells, 2NF, 3NF, Boyce-Codd (BCNF)."),
        ("8", "dbms_database_acid_transactions.pdf", "DBMS", "Database transactions: ACID guarantees, Write-Ahead Logging (WAL), Serializability, Two-Phase Locking (2PL)."),
        ("9", "dsa_codility_binary_search.pdf", "DSA", "Codility Chapter 14: Logarithmic search space, mid = (beg+end)//2, binary search on answers, monotonic arrays."),
        ("10", "dsa_quicksort_lomuto_partition.pdf", "DSA", "Quicksort algorithm, Lomuto partitioning scheme, pivot selection, loop invariants, divide-and-conquer.")
    ]

    for i, row in enumerate(kb_rows):
        for j, val in enumerate(row):
            cell = kb_tbl.cell(i + 1, j)
            set_cell_background(cell, "f8fafc" if i % 2 == 0 else "ffffff")
            set_cell_margins(cell, top=60, bottom=60, left=80, right=80)
            p = cell.paragraphs[0]
            r = p.add_run(val)
            r.font.size = Pt(8.5)
            if j == 0 or j == 1:
                r.bold = True

    doc.add_paragraph()

    # SECTION 6: WHAT HAS BEEN DONE TILL NOW
    h1 = doc.add_heading("6. Engineering Milestones Completed Till Now", level=1)
    milestones = [
        ("Milestone 1: Full-Stack Project Scaffolding", "Next.js 14 frontend, FastAPI backend, PostgreSQL relational database, and Redis Celery worker established."),
        ("Milestone 2: Hybrid RAG Engine Integration", "ChromaDB vector collection indexed with 135 chunks embedded using Google Gemini with Tavily web fallback."),
        ("Milestone 3: AI Verification Agent", "Automated claim extraction and factual scoring badge embedded in every generated lesson."),
        ("Milestone 4: Programmatic Remotion Video Studio", "React-based Remotion 4.0 engine rendering 1080p/720p motion graphics with camera movement, glow orbs, and syntax highlighting."),
        ("Milestone 5: Neural TTS & Audio Sync", "Edge TTS synthesizing natural speech with millisecond Mutagen audio measurement to dynamically calculate scene durations."),
        ("Milestone 6: Domain-Specific Visual Architectures", "Complete separation of visual formats for Machine Learning, DBMS, DSA, and Networks so non-network topics never use layer stacks."),
        ("Milestone 7: Windows Environment & Low-Memory Hardening", "Resolved Windows terminal CP1252 encoding crashes, hnswlib memory violations, and optimized Remotion rendering with single-worker concurrency and bundle caching.")
    ]
    for title, desc in milestones:
        p = doc.add_paragraph()
        r_t = p.add_run(f"✅ {title}: ")
        r_t.bold = True
        r_d = p.add_run(desc)

    doc.add_paragraph()

    # SECTION 7: WHAT ELSE WILL BE DONE (FUTURE ROADMAP)
    h1 = doc.add_heading("7. Future Roadmap & Upcoming Capabilities", level=1)
    roadmap = [
        ("Phase 1: In-Browser Interactive Code Playground", "Integrate WebAssembly-powered Python and SQLite execution environments directly below the video player so students can write code while watching."),
        ("Phase 2: Multi-Lingual Neural Voice Dubbing", "Expand Edge TTS to synthesize voiceovers in Hindi, Spanish, French, German, and Japanese with automatic subtitle localization."),
        ("Phase 3: Adaptive Quiz-Driven Remediation", "If a student fails a quiz question, the system dynamically generates a 30-second targeted micro-video addressing the exact misconception."),
        ("Phase 4: Automated PDF Cheat Sheet & Formula Card Generator", "Generate downloadable 2-page executive summary sheets with formulas, diagrams, and code snippets for offline exam review."),
        ("Phase 5: Cloud Containerized Production Cluster", "Package the entire architecture into Docker Compose and Kubernetes Helm charts for one-click deployment to AWS ECS / GCP Cloud Run.")
    ]
    for title, desc in roadmap:
        p = doc.add_paragraph()
        r_t = p.add_run(f"🚀 {title}: ")
        r_t.bold = True
        r_d = p.add_run(desc)

    doc.save(DOCX_PATH)
    print(f"Successfully generated Word Document at: {DOCX_PATH}")

# ==============================================================================
# PART 2: GENERATE COMPREHENSIVE PRESENTATION (.PPTX)
# ==============================================================================
def create_slide(prs, title_text, subtitle_text=""):
    slide = prs.slides.add_slide(prs.slide_layouts[6]) # blank layout
    
    # Dark Navy Background
    bg = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
    bg.fill.solid()
    bg.fill.fore_color.rgb = PptRGBColor(15, 23, 42) # Slate 900
    bg.line.fill.background()

    # Title Banner
    tb = slide.shapes.add_textbox(PptInches(0.8), PptInches(0.5), PptInches(11.7), PptInches(1.0))
    tf = tb.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = title_text
    p.font.size = PptPt(28)
    p.font.bold = True
    p.font.color.rgb = PptRGBColor(56, 189, 248) # Cyan

    if subtitle_text:
        p2 = tf.add_paragraph()
        p2.text = subtitle_text
        p2.font.size = PptPt(14)
        p2.font.color.rgb = PptRGBColor(148, 163, 184) # Slate 400
        
    return slide

def add_card(slide, left, top, width, height, title, points, bg_color=(30, 41, 59), border_color=(56, 189, 248)):
    card = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    card.fill.solid()
    card.fill.fore_color.rgb = PptRGBColor(*bg_color)
    card.line.color.rgb = PptRGBColor(*border_color)
    card.line.width = PptPt(1.5)

    tf = card.text_frame
    tf.word_wrap = True
    tf.margin_left = PptInches(0.2)
    tf.margin_right = PptInches(0.2)
    tf.margin_top = PptInches(0.2)
    tf.margin_bottom = PptInches(0.2)

    p_title = tf.paragraphs[0]
    p_title.text = title
    p_title.font.bold = True
    p_title.font.size = PptPt(16)
    p_title.font.color.rgb = PptRGBColor(248, 250, 252)

    for pt in points:
        p = tf.add_paragraph()
        p.text = f"• {pt}"
        p.font.size = PptPt(12)
        p.font.color.rgb = PptRGBColor(203, 213, 225)
        p.space_before = PptPt(4)

def build_presentation():
    prs = Presentation()
    prs.slide_width = PptInches(13.333) # 16:9 Widescreen
    prs.slide_height = PptInches(7.5)

    # SLIDE 1: Title Slide
    s1 = prs.slides.add_slide(prs.slide_layouts[6])
    bg = s1.shapes.add_shape(MSO_SHAPE.RECTANGLE, 0, 0, prs.slide_width, prs.slide_height)
    bg.fill.solid()
    bg.fill.fore_color.rgb = PptRGBColor(15, 23, 42)
    bg.line.fill.background()

    tb = s1.shapes.add_textbox(PptInches(1.0), PptInches(2.0), PptInches(11.3), PptInches(3.5))
    tf = tb.text_frame
    tf.word_wrap = True
    
    p = tf.paragraphs[0]
    p.text = "AI Adaptive Course & Video Platform"
    p.font.size = PptPt(44)
    p.font.bold = True
    p.font.color.rgb = PptRGBColor(56, 189, 248) # Cyan

    p2 = tf.add_paragraph()
    p2.text = "Autonomous Multi-Subject Course Generation with Programmatic 1080p Video Rendering & Textbook RAG"
    p2.font.size = PptPt(20)
    p2.font.color.rgb = PptRGBColor(248, 250, 252)
    p2.space_before = PptPt(10)

    p3 = tf.add_paragraph()
    p3.text = "Full Stack Architecture | 10 Textbook ChromaDB Ingestion | Remotion Engine | 4 Distinct Pedagogies"
    p3.font.size = PptPt(14)
    p3.font.color.rgb = PptRGBColor(148, 163, 184)
    p3.space_before = PptPt(20)

    # SLIDE 2: Executive Summary & Vision
    s2 = create_slide(prs, "1. Executive Summary & Vision", "Solving the Limitations of Generic Online Course Creation")
    add_card(s2, PptInches(0.8), PptInches(1.8), PptInches(5.6), PptInches(5.0),
             "The Problem in Online Education", [
                 "Static slideshows and boring bullet-point presentations lack visual engagement.",
                 "AI video generators produce hallucinated content without verified textbook backing.",
                 "Prior systems used identical video formats (e.g. computer network layers) for ALL subjects.",
                 "High rendering latency and high memory consumption crash local rendering engines."
             ], border_color=(244, 63, 94))
    add_card(s2, PptInches(6.8), PptInches(1.8), PptInches(5.6), PptInches(5.0),
             "Our Solution & Innovation", [
                 "Zero-Loss RAG: 10 authoritative textbooks embedded in ChromaDB for factual precision.",
                 "Multi-Subject Blueprints: Tailored visual architectures for ML, DBMS, DSA, and Networks.",
                 "Programmatic Remotion: Real-time 30fps animated videos with neural voiceover sync.",
                 "AI Verification: Real-time claim extraction and academic accuracy scoring badges."
             ], border_color=(16, 185, 129))

    # SLIDE 3: System Topology & Architecture
    s3 = create_slide(prs, "2. System Topology & Architecture", "Decoupled Asynchronous Microservices Infrastructure")
    add_card(s3, PptInches(0.8), PptInches(1.8), PptInches(3.6), PptInches(5.0),
             "Client Presentation Tier", [
                 "Next.js 14 App Router",
                 "React 19 & Tailwind CSS",
                 "Remotion Web Player Component",
                 "Real-time Job Polling (0-100%)",
                 "Interactive Quiz & Assessment UI"
             ])
    add_card(s3, PptInches(4.8), PptInches(1.8), PptInches(3.6), PptInches(5.0),
             "Core Services Tier", [
                 "FastAPI High-Speed API Gateway",
                 "Celery Distributed Worker (-P solo)",
                 "Redis Message Broker (Docker:6379)",
                 "PostgreSQL Relational Storage",
                 "Groq (openai/gpt-oss-120b) LLM Engine"
             ])
    add_card(s3, PptInches(8.8), PptInches(1.8), PptInches(3.6), PptInches(5.0),
             "RAG & Rendering Engines", [
                 "ChromaDB Local Vector Engine",
                 "Google Gemini Embeddings (preview-2)",
                 "Remotion 4.0 Programmatic Video",
                 "Edge TTS Neural Speech Synthesis",
                 "Tavily Real-time Web Fallback Search"
             ])

    # SLIDE 4: Comprehensive Tech Stack
    s4 = create_slide(prs, "3. Comprehensive Technology Stack", "Production-Grade Modern Engineering Components")
    add_card(s4, PptInches(0.8), PptInches(1.8), PptInches(3.6), PptInches(2.4),
             "Frontend Framework", [
                 "Next.js 14, React 19",
                 "Tailwind CSS Dark Theme",
                 "Lucide React Icons",
                 "@remotion/player Integration"
             ])
    add_card(s4, PptInches(4.8), PptInches(1.8), PptInches(3.6), PptInches(2.4),
             "Backend & Distributed Queue", [
                 "Python 3.10+, FastAPI, Uvicorn",
                 "Celery Distributed Worker",
                 "Redis 7.0 In-Memory Broker",
                 "SQLAlchemy ORM + PostgreSQL"
             ])
    add_card(s4, PptInches(8.8), PptInches(1.8), PptInches(3.6), PptInches(2.4),
             "AI Models & Vectors", [
                 "Groq (openai/gpt-oss-120b)",
                 "Google Gemini Embedding-2",
                 "ChromaDB Persistent Vector DB",
                 "Tavily Academic Web API"
             ])
    add_card(s4, PptInches(0.8), PptInches(4.4), PptInches(5.6), PptInches(2.4),
             "Motion Video Engine (Remotion)", [
                 "Remotion 4.0 React Video Engine",
                 "Headless Chromium Hardware GPU (ANGLE)",
                 "Interpolated Dynamic Motion & Transitions",
                 "Single-Worker Low-Memory Concurrency Profile"
             ])
    add_card(s4, PptInches(6.8), PptInches(4.4), PptInches(5.6), PptInches(2.4),
             "Audio & Speech Processing", [
                 "Microsoft Edge Neural TTS (Christopher)",
                 "Mutagen Exact Audio Cadence Measurement",
                 "Dynamic Millisecond Scene Timestamp Sync",
                 "Multi-track Multiplexed Audio-Video Output"
             ])

    # SLIDE 5: The 8-Stage Pipeline
    s5 = create_slide(prs, "4. The 8-Stage Video Generation Pipeline", "Autonomous Workflow from Topic Query to Final Rendered MP4")
    add_card(s5, PptInches(0.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "Stages 1 - 2: RAG & Domain", [
                 "1. Domain Detection:",
                 "Routes topic to ML, DBMS, DSA, or Networks.",
                 "2. Hybrid RAG Search:",
                 "Queries ChromaDB (135 textbook chunks).",
                 "Tavily search fallback if unindexed."
             ])
    add_card(s5, PptInches(3.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "Stages 3 - 4: Content & Truth", [
                 "3. Pedagogical Content:",
                 "Groq writes deep markdown explanation & script.",
                 "4. AI Fact Verification:",
                 "Extracts testable claims, computes factual score."
             ])
    add_card(s5, PptInches(6.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "Stages 5 - 6: Visuals & Audio", [
                 "5. 8-Scene Planning:",
                 "Generates domain-specific visual JSON blueprint.",
                 "6. Neural TTS Sync:",
                 "Synthesizes voice, measures audio to the millisecond."
             ])
    add_card(s5, PptInches(9.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "Stages 7 - 8: Render & Store", [
                 "7. Remotion Render:",
                 "Headless Chrome renders 30fps MP4 with ANGLE GPU.",
                 "8. Database Mount:",
                 "Stores lesson, video URL, quiz, and references."
             ])

    # SLIDE 6: ChromaDB Ingestion
    s6 = create_slide(prs, "5. Knowledge Base: 10 Uploaded Textbooks Ingested", "135 Chunks with Zero Information Loss across 4 Core Disciplines")
    add_card(s6, PptInches(0.8), PptInches(1.8), PptInches(5.6), PptInches(2.4),
             "Machine Learning (59 Chunks)", [
                 "Doc 1: Random Forest Introduction (10 Pages)",
                 "Doc 2: Dan Roth CS446 Decision Trees (15 Pages)",
                 "Doc 3: Supervised Learning ERM Theory (15 Pages)",
                 "Doc 4: Stanford CME 250 Regression (15 Pages)"
             ])
    add_card(s6, PptInches(6.8), PptInches(1.8), PptInches(5.6), PptInches(2.4),
             "Computer Networks (32 Chunks)", [
                 "Doc 5: Reference Models in Networks (18 Pages)",
                 "Doc 6: TCP 3-Way Handshake & SNMP (6 Pages)",
                 "OSI 7-Layer vs TCP/IP 4-Layer architecture",
                 "Sliding window flow control & packet headers"
             ])
    add_card(s6, PptInches(0.8), PptInches(4.4), PptInches(5.6), PptInches(2.4),
             "DBMS (24 Chunks)", [
                 "Doc 7: Unit 4 Normalization in DBMS (11 Pages)",
                 "Doc 8: Database ACID Transactions (7 Pages)",
                 "1NF, 2NF, 3NF, BCNF, functional dependencies",
                 "Write-Ahead Logging (WAL) & 2PL serializability"
             ])
    add_card(s6, PptInches(6.8), PptInches(4.4), PptInches(5.6), PptInches(2.4),
             "Data Structures & Algorithms (20 Chunks)", [
                 "Doc 9: Codility Chapter 14 Binary Search (3 Pages)",
                 "Doc 10: Quicksort & Lomuto Partition (15 Pages)",
                 "Logarithmic search space & invariant guards",
                 "In-place pivot partitioning & asymptotic Big-O"
             ])

    # SLIDE 7: The 4 Distinct Pedagogical Architectures
    s7 = create_slide(prs, "6. Multi-Subject Pedagogical Distinction", "Saying Goodbye to One-Size-Fits-All Video Templates")
    add_card(s7, PptInches(0.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "Machine Learning", [
                 "Tree Structure Visuals",
                 "Feature Cutoff & Purity",
                 "Ensemble Majority Voting",
                 "Scikit-Learn Code Snippets",
                 "Bias vs Variance Matrix",
                 "OOB Production Rules"
             ])
    add_card(s7, PptInches(3.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "DBMS", [
                 "Relational Schema Flow",
                 "1NF to BCNF Elimination",
                 "SQL DDL Schema Snippets",
                 "FD Decomposition Pipeline",
                 "Entity Dependency Graphs",
                 "ACID Integrity Invariants"
             ])
    add_card(s7, PptInches(6.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "DSA", [
                 "Array Memory Ribbons",
                 "Low, Mid, High Pointers",
                 "Invariant Bounds Flow",
                 "Python/C++ Overflow Guards",
                 "Halving Pipeline Trace",
                 "Big-O Complexity Matrix"
             ])
    add_card(s7, PptInches(9.8), PptInches(1.8), PptInches(2.7), PptInches(5.0),
             "Computer Networks", [
                 "OSI / TCP Layer Stack",
                 "Packet Encapsulation",
                 "3-Way Handshake Loop",
                 "Sliding Window Cards",
                 "TCP vs UDP Protocol Grid",
                 "Socket Timeouts & MTU"
             ])

    # SLIDE 8: Remotion Engine & Visual Library
    s8 = create_slide(prs, "7. Remotion Video Engine & Visual Library", "High-Performance Programmatic Motion Graphics")
    add_card(s8, PptInches(0.8), PptInches(1.8), PptInches(5.6), PptInches(5.0),
             "Supported Visual Component Types", [
                 "title_card: Hero entrance with cosmic ambient glow orbs.",
                 "array_memory: Interactive memory cells with pointer badges.",
                 "tree_structure: Hierarchical nodes, split cutoffs & purity bars.",
                 "code_snippet: Dark IDE frame with Python/SQL/C++ syntax.",
                 "system_pipeline: Linear stage flow cards with execution badges.",
                 "concept_network: Mind-map nodes and connecting relationships.",
                 "layer_stack: Multi-tier architectural stacks (for Networks only).",
                 "comparison: Side-by-side Naive vs Optimized cards.",
                 "comparison_matrix: Full multi-attribute trade-off matrix.",
                 "text_bullets: Senior engineering production invariants."
             ])
    add_card(s8, PptInches(6.8), PptInches(1.8), PptInches(5.6), PptInches(5.0),
             "Performance & Motion Architecture", [
                 "React Interpolate: Smooth spring curves for entrance and exit.",
                 "GPU Rasterization: Uses ANGLE DirectX backend for fast rendering.",
                 "Scale Scaling: 720p HD scaling (56% fewer pixels to rasterize).",
                 "Single-Worker Low-Memory Profile: Prevents out-of-memory errors on client laptops.",
                 "Bundle Caching: Eliminates repeated webpack compile overhead.",
                 "Dynamic FPS: Rendered cleanly at standard 30 FPS."
             ])

    # SLIDE 9: Engineering Challenges Solved
    s9 = create_slide(prs, "8. Critical Engineering Challenges Solved", "Overcoming Native OS, Memory, and Platform Bottlenecks")
    add_card(s9, PptInches(0.8), PptInches(1.8), PptInches(3.6), PptInches(5.0),
             "Windows Terminal Encodings", [
                 "Problem: Python scripts crashed with UnicodeEncodeError (CP1252) when printing emojis & symbols.",
                 "Resolution: Configured sys.stdout.reconfigure(encoding='utf-8') across all RAG and ingest modules."
             ])
    add_card(s9, PptInches(4.8), PptInches(1.8), PptInches(3.6), PptInches(5.0),
             "HNSWlib Windows Violation", [
                 "Problem: ChromaDB native C++ hnswlib crashed on Windows when indexing >90 vector items.",
                 "Resolution: Set sync_threshold: 100000 in collection metadata, enabling crash-free NumPy cosine indexing."
             ])
    add_card(s9, PptInches(8.8), PptInches(1.8), PptInches(3.6), PptInches(5.0),
             "Chromium Memory Crashes", [
                 "Problem: Remotion crashed with exit code 3221226505 when system RAM was low (<100MB free).",
                 "Resolution: Reduced concurrency to 1 worker, added bundle caching, and set NODE_OPTIONS memory limits."
             ])

    # SLIDE 10: Milestones & Accomplishments Till Now
    s10 = create_slide(prs, "9. What We Have Done Till Now", "Complete Full-Stack Platform Accomplishments")
    add_card(s10, PptInches(0.8), PptInches(1.8), PptInches(5.6), PptInches(5.0),
             "RAG & Curriculum Engine", [
                 "✅ 10 Academic textbooks chunked and stored in ChromaDB (135 chunks).",
                 "✅ Google Gemini Preview-2 vector embeddings integrated.",
                 "✅ Groq 120B model generating subject-tailored lessons.",
                 "✅ Real-time automated claim extraction & factual accuracy score.",
                 "✅ Interactive quiz generator validating lesson takeaways."
             ], border_color=(16, 185, 129))
    add_card(s10, PptInches(6.8), PptInches(1.8), PptInches(5.6), PptInches(5.0),
             "Video & Infrastructure", [
                 "✅ Remotion 4.0 programmatically generating animated 1080p MP4s.",
                 "✅ Edge Neural TTS voiceover synchronized down to the millisecond.",
                 "✅ 4 Subject-specific visual architectures eliminating duplicate layouts.",
                 "✅ Celery distributed background task queue with solo Windows pool.",
                 "✅ Clean Next.js 14 interactive studio UI with live progress polling."
             ], border_color=(16, 185, 129))

    # SLIDE 11: Future Roadmap & Next Steps
    s11 = create_slide(prs, "10. Future Roadmap & What We Will Be Doing", "Next-Gen Capabilities for the Platform")
    add_card(s11, PptInches(0.8), PptInches(1.8), PptInches(5.6), PptInches(2.4),
             "Phase 1: In-Browser Code Sandbox", [
                 "WebAssembly-powered Python and SQLite execution engine.",
                 "Students write and execute code side-by-side with the animated video."
             ])
    add_card(s11, PptInches(6.8), PptInches(1.8), PptInches(5.6), PptInches(2.4),
             "Phase 2: Multilingual Voice Dubbing", [
                 "Automated voiceover translation into Hindi, Spanish, French, and German.",
                 "Synced multilingual subtitle generation."
             ])
    add_card(s11, PptInches(0.8), PptInches(4.4), PptInches(5.6), PptInches(2.4),
             "Phase 3: Adaptive Quiz Remediation", [
                 "Dynamic 30-second micro-videos triggered if a student fails a quiz question.",
                 "Targeted remediation addressing specific conceptual pitfalls."
             ])
    add_card(s11, PptInches(6.8), PptInches(4.4), PptInches(5.6), PptInches(2.4),
             "Phase 4: Cloud Cluster Deployment", [
                 "Kubernetes and Docker Compose recipes for production cloud scaling.",
                 "AWS S3 video persistence and CDN streaming."
             ])

    # SLIDE 12: Summary & Impact
    s12 = create_slide(prs, "11. Conclusion & Key Takeaways", "Transforming Education Through Autonomous AI Generation")
    add_card(s12, PptInches(0.8), PptInches(1.8), PptInches(11.7), PptInches(5.0),
             "Why This Platform Stands Out", [
                 "1. Academic Rigor: Powered by authoritative textbooks rather than general web hallucinations.",
                 "2. Pedagogical Distinction: Every subject looks, feels, and teaches like its true discipline (ML != Networks).",
                 "3. Automated Broadcast Video: Zero manual video editing needed; code turns into broadcast MP4 in under 2 minutes.",
                 "4. Production Ready: Built on battle-tested enterprise components (FastAPI, Celery, PostgreSQL, ChromaDB, Next.js).",
                 "5. Extensible Foundation: Ready for interactive code playgrounds, adaptive quizzes, and multilingual global reach."
             ], border_color=(56, 189, 248))

    prs.save(PPTX_PATH)
    print(f"Successfully generated PowerPoint Presentation at: {PPTX_PATH}")

if __name__ == "__main__":
    build_word_document()
    build_presentation()
    print("=" * 70)
    print("GENERATION COMPLETED SUCCESSFULLY!")
    print(f"Word Document: {DOCX_PATH}")
    print(f"PowerPoint Presentation: {PPTX_PATH}")
    print("=" * 70)
