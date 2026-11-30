import os
import docx
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn

def set_cell_background(cell, fill_hex):
    """Sets background color of a table cell."""
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tc_pr.append(shd)

def set_cell_margins(cell, top=100, bottom=100, left=150, right=150):
    """Sets cell margins in twips."""
    tc_pr = cell._tc.get_or_add_tcPr()
    tc_mar = parse_xml(
        f'<w:tcMar {nsdecls("w")}>'
        f'<w:top w:w="{top}" w:type="dxa"/>'
        f'<w:bottom w:w="{bottom}" w:type="dxa"/>'
        f'<w:left w:w="{left}" w:type="dxa"/>'
        f'<w:right w:w="{right}" w:type="dxa"/>'
        f'</w:tcMar>'
    )
    tc_pr.append(tc_mar)

def add_reference_box(doc, references):
    """Creates a sleek, bordered academic reference box."""
    table = doc.add_table(rows=1, cols=1)
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    table.autofit = False
    
    cell = table.cell(0, 0)
    cell.width = Inches(6.5)
    set_cell_background(cell, "F0F4F8")  # Soft blue/slate tint
    set_cell_margins(cell, top=140, bottom=140, left=200, right=200)
    
    # Border styling (thin navy left border)
    tc_pr = cell._tc.get_or_add_tcPr()
    borders = parse_xml(
        f'<w:tcBorders {nsdecls("w")}>'
        f'<w:top w:val="none"/>'
        f'<w:left w:val="single" w:sz="24" w:space="0" w:color="1B365D"/>'
        f'<w:bottom w:val="none"/>'
        f'<w:right w:val="none"/>'
        f'</w:tcBorders>'
    )
    tc_pr.append(borders)
    
    p = cell.paragraphs[0]
    p.paragraph_format.space_before = Pt(2)
    p.paragraph_format.space_after = Pt(4)
    run_title = p.add_run("🏛️ Authoritative Academic References:")
    run_title.font.name = "Calibri"
    run_title.font.size = Pt(10.5)
    run_title.font.bold = True
    run_title.font.color.rgb = RGBColor(0x1B, 0x36, 0x5D)
    
    for ref in references:
        p_ref = cell.add_paragraph()
        p_ref.paragraph_format.space_before = Pt(1)
        p_ref.paragraph_format.space_after = Pt(2)
        p_ref.paragraph_format.left_indent = Inches(0.15)
        run_dot = p_ref.add_run("• ")
        run_dot.font.color.rgb = RGBColor(0x2B, 0x6C, 0xB0)
        run_dot.font.bold = True
        run_text = p_ref.add_run(ref)
        run_text.font.name = "Calibri"
        run_text.font.size = Pt(9.5)
        run_text.font.color.rgb = RGBColor(0x33, 0x41, 0x55)
        
    doc.add_paragraph().paragraph_format.space_after = Pt(4)

def add_subject_header(doc, subject_title, subject_code):
    h = doc.add_heading(level=1)
    h.paragraph_format.space_before = Pt(14)
    h.paragraph_format.space_after = Pt(4)
    h.paragraph_format.keep_with_next = True
    
    r_code = h.add_run(f"[{subject_code}] ")
    r_code.font.name = "Calibri"
    r_code.font.size = Pt(18)
    r_code.font.bold = True
    r_code.font.color.rgb = RGBColor(0x02, 0x84, 0xC7)  # Sky blue
    
    r_title = h.add_run(subject_title)
    r_title.font.name = "Calibri"
    r_title.font.size = Pt(18)
    r_title.font.bold = True
    r_title.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A)  # Deep slate

def add_part_header(doc, part_title):
    h = doc.add_paragraph()
    h.paragraph_format.space_before = Pt(12)
    h.paragraph_format.space_after = Pt(4)
    h.paragraph_format.keep_with_next = True
    
    r = h.add_run(part_title)
    r.font.name = "Calibri"
    r.font.size = Pt(12.5)
    r.font.bold = True
    r.font.color.rgb = RGBColor(0x1E, 0x3A, 0x8A)  # Navy blue

def add_chapter_header(doc, chapter_title):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(8)
    p.paragraph_format.space_after = Pt(3)
    p.paragraph_format.keep_with_next = True
    
    r = p.add_run(chapter_title)
    r.font.name = "Calibri"
    r.font.size = Pt(11)
    r.font.bold = True
    r.font.color.rgb = RGBColor(0x0F, 0x76, 0x6E)  # Deep teal

def add_topic(doc, code, title):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.25)
    p.paragraph_format.space_before = Pt(0)
    p.paragraph_format.space_after = Pt(2.5)
    
    r_code = p.add_run(f"{code}  ")
    r_code.font.name = "Consolas"
    r_code.font.size = Pt(9.5)
    r_code.font.bold = True
    r_code.font.color.rgb = RGBColor(0x02, 0x84, 0xC7)
    
    r_title = p.add_run(title)
    r_title.font.name = "Calibri"
    r_title.font.size = Pt(10)
    r_title.font.color.rgb = RGBColor(0x1E, 0x29, 0x3B)

def build_document(output_path):
    doc = docx.Document()
    
    # 1. Page Margins (1 inch all around)
    for section in doc.sections:
        section.top_margin = Inches(1.0)
        section.bottom_margin = Inches(1.0)
        section.left_margin = Inches(1.0)
        section.right_margin = Inches(1.0)
        
        # Add Header / Footer
        footer = section.footer
        p_ft = footer.paragraphs[0]
        p_ft.alignment = WD_ALIGN_PARAGRAPH.RIGHT
        f_run = p_ft.add_run("Master Curriculum Index • Basic to Advanced")
        f_run.font.name = "Calibri"
        f_run.font.size = Pt(8.5)
        f_run.font.color.rgb = RGBColor(0x94, 0xA3, 0xB8)

    # 2. Document Title
    p_title = doc.add_paragraph()
    p_title.paragraph_format.space_before = Pt(0)
    p_title.paragraph_format.space_after = Pt(4)
    run_doc_title = p_title.add_run("Computer Science & AI Curriculum Index")
    run_doc_title.font.name = "Calibri"
    run_doc_title.font.size = Pt(24)
    run_doc_title.font.bold = True
    run_doc_title.font.color.rgb = RGBColor(0x0F, 0x17, 0x2A)

    p_sub = doc.add_paragraph()
    p_sub.paragraph_format.space_before = Pt(0)
    p_sub.paragraph_format.space_after = Pt(16)
    run_doc_sub = p_sub.add_run("Textbook-Grade Syllabus Specification (Basic to Advanced) for DSA, DBMS, Computer Networks, and Machine Learning")
    run_doc_sub.font.name = "Calibri"
    run_doc_sub.font.size = Pt(11)
    run_doc_sub.font.italic = True
    run_doc_sub.font.color.rgb = RGBColor(0x47, 0x55, 0x69)

    # Divider line
    p_div = doc.add_paragraph()
    p_div.paragraph_format.space_after = Pt(12)
    p_div_border = parse_xml(f'<w:pBdr {nsdecls("w")}><w:bottom w:val="single" w:sz="12" w:space="1" w:color="0284C7"/></w:pBdr>')
    p_div._p.get_or_add_pPr().append(p_div_border)

    # =========================================================================
    # SUBJECT 1: DATA STRUCTURES & ALGORITHMS (DSA)
    # =========================================================================
    add_subject_header(doc, "Data Structures & Algorithms (DSA)", "SUBJECT 1")
    add_reference_box(doc, [
        "Primary Standard Textbook: 'Introduction to Algorithms' (CLRS) by Cormen, Leiserson, Rivest, and Stein (MIT Press).",
        "University Curriculums: MIT 6.006 (Introduction to Algorithms) & Stanford CS 161 (Design and Analysis of Algorithms).",
        "Accreditation Standard: GATE Computer Science Official Syllabus & ACM/IEEE CS2023 Guidelines."
    ])

    add_part_header(doc, "PART ONE ■ PROGRAMMING BASICS & ALGORITHMIC ANALYSIS")
    add_chapter_header(doc, "Chapter 1: Programming Primitives & Memory Model")
    add_topic(doc, "1.1", "Variables, Primitive Data Types, and Memory Footprint")
    add_topic(doc, "1.2", "Pointers, Memory Addresses, and Dereferencing")
    add_topic(doc, "1.3", "Stack Memory Allocation vs. Dynamic Heap Allocation")
    add_topic(doc, "1.4", "Function Call Mechanisms: Pass-by-Value vs. Pass-by-Reference")
    add_topic(doc, "1.5", "Bitwise Operations and Bitmasks")

    add_chapter_header(doc, "Chapter 2: Asymptotic Analysis & Algorithmic Complexity")
    add_topic(doc, "2.1", "Why Complexity Matters: Time and Space Bounds")
    add_topic(doc, "2.2", "Asymptotic Notations: Big-O, Big-Omega, and Big-Theta")
    add_topic(doc, "2.3", "Best, Average, and Worst-Case Analysis")
    add_topic(doc, "2.4", "Space Complexity and In-Place Invariants")
    add_topic(doc, "2.5", "Solving Recurrences: Recursion Tree Method and Master Theorem")

    add_part_header(doc, "PART TWO ■ LINEAR DATA STRUCTURES")
    add_chapter_header(doc, "Chapter 3: Arrays, Strings & Dynamic Vectors")
    add_topic(doc, "3.1", "Contiguous Memory Layout and Base Address Math (O(1) Access)")
    add_topic(doc, "3.2", "Basic Array Operations: Traversal, Insertion, and In-Place Deletion")
    add_topic(doc, "3.3", "Dynamic Vectors: Capacity, Geometric Growth, and Amortized O(1) Time")
    add_topic(doc, "3.4", "Strings: Character Encodings (ASCII/Unicode), Immutability, and Traversal")
    add_topic(doc, "3.5", "Two-Pointer Technique and Sliding Window Optimization")

    add_chapter_header(doc, "Chapter 4: Linked Lists")
    add_topic(doc, "4.1", "The Node Concept: Data Payload and Pointer References")
    add_topic(doc, "4.2", "Singly Linked Lists: Head/Tail Traversal and Edge-Case Mutations")
    add_topic(doc, "4.3", "Doubly Linked Lists: Bidirectional Traversal and Sentinel Nodes")
    add_topic(doc, "4.4", "Circular Linked Lists: Structure and Use Cases")
    add_topic(doc, "4.5", "Classic Linked List Algorithms: In-Place Reversal and Floyd’s Cycle Detection")

    add_chapter_header(doc, "Chapter 5: Stacks and Queues")
    add_topic(doc, "5.1", "The Stack Abstract Data Type (ADT): LIFO Contract")
    add_topic(doc, "5.2", "Stack Implementations: Array vs. Linked List Trade-offs")
    add_topic(doc, "5.3", "Stack Applications: Bracket Validation and Infix/Postfix Evaluation")
    add_topic(doc, "5.4", "The Queue ADT: FIFO Contract and Queue Underflow/Overflow")
    add_topic(doc, "5.5", "Circular Ring Buffers and Double-Ended Queues (Deque)")

    add_part_header(doc, "PART THREE ■ RECURSION, BACKTRACKING & SORTING")
    add_chapter_header(doc, "Chapter 6: Recursion & Divide-and-Conquer")
    add_topic(doc, "6.1", "The Anatomy of Recursion: Base Cases and Reduction Steps")
    add_topic(doc, "6.2", "The Call Stack Trace, Frame Allocation, and Stack Overflow")
    add_topic(doc, "6.3", "Tail Call Optimization (TCO)")
    add_topic(doc, "6.4", "The Divide-and-Conquer Paradigm")

    add_chapter_header(doc, "Chapter 7: Backtracking")
    add_topic(doc, "7.1", "State Space Trees and Depth-First Search Exploration")
    add_topic(doc, "7.2", "Generating Subsets, Combinations, and Permutations")
    add_topic(doc, "7.3", "The N-Queens Problem and Constraint Pruning")
    add_topic(doc, "7.4", "Sudoku Solver and Grid Backtracking")

    add_chapter_header(doc, "Chapter 8: Searching & Sorting")
    add_topic(doc, "8.1", "Linear Search vs. Binary Search on Monotonic Ranges")
    add_topic(doc, "8.2", "Binary Search Variants: Lower Bound, Upper Bound, and Rotated Arrays")
    add_topic(doc, "8.3", "Elementary Sorts: Bubble Sort, Selection Sort, and Insertion Sort")
    add_topic(doc, "8.4", "Logarithmic Sorts: Merge Sort (Stable) and Quicksort Partitioning")
    add_topic(doc, "8.5", "Non-Comparison Sorts: Counting Sort and Radix Sort")

    add_part_header(doc, "PART FOUR ■ HIERARCHICAL STRUCTURES: TREES & HEAPS")
    add_chapter_header(doc, "Chapter 9: Binary Trees")
    add_topic(doc, "9.1", "Tree Terminology: Root, Parent, Child, Leaf, Depth, and Height")
    add_topic(doc, "9.2", "Classifications: Full, Complete, Perfect, and Degenerate Trees")
    add_topic(doc, "9.3", "Depth-First Traversals: Inorder, Preorder, and Postorder")
    add_topic(doc, "9.4", "Breadth-First Level-Order Traversal using Queues")
    add_topic(doc, "9.5", "Tree Height, Diameter, and Maximum Path Sum")

    add_chapter_header(doc, "Chapter 10: Binary Search Trees (BST) & Self-Balancing Trees")
    add_topic(doc, "10.1", "The BST Invariant: Left Subtree < Node < Right Subtree")
    add_topic(doc, "10.2", "BST Search, Insertion, and Deletion (Leaf, Single-Child, Two-Child)")
    add_topic(doc, "10.3", "Skewed Trees and Degeneration into O(n) Lists")
    add_topic(doc, "10.4", "AVL Trees: Height Balance Factors and Rotations (LL, RR, LR, RL)")
    add_topic(doc, "10.5", "Red-Black Trees: Color Invariants and Black-Height Guarantees")

    add_chapter_header(doc, "Chapter 11: Heaps and Priority Queues")
    add_topic(doc, "11.1", "Array Representation of Complete Binary Trees (2i+1, 2i+2)")
    add_topic(doc, "11.2", "Max-Heap vs. Min-Heap Properties")
    add_topic(doc, "11.3", "Sift-Up and Sift-Down Heapify Mechanics")
    add_topic(doc, "11.4", "Linear-Time Heap Construction: O(n) build_heap")
    add_topic(doc, "11.5", "Heapsort and Top-K Streaming Elements")

    add_part_header(doc, "PART FIVE ■ GRAPHS & DYNAMIC PROGRAMMING (ADVANCED)")
    add_chapter_header(doc, "Chapter 12: Graph Theory & Traversals")
    add_topic(doc, "12.1", "Graph Definitions: Directed, Undirected, Weighted, Cyclic vs. DAG")
    add_topic(doc, "12.2", "Storage: Adjacency Matrix vs. Adjacency List")
    add_topic(doc, "12.3", "Breadth-First Search (BFS): Shortest Path on Unweighted Graphs")
    add_topic(doc, "12.4", "Depth-First Search (DFS) and Cycle Detection")
    add_topic(doc, "12.5", "Topological Sorting: Kahn’s Algorithm and DFS Stack")

    add_chapter_header(doc, "Chapter 13: Graph Optimization Algorithms")
    add_topic(doc, "13.1", "Dijkstra’s Algorithm: Greedy Single-Source Shortest Path")
    add_topic(doc, "13.2", "Bellman-Ford Algorithm: Negative Weight Edges and Cycle Detection")
    add_topic(doc, "13.3", "Minimum Spanning Trees (MST): Prim’s Algorithm")
    add_topic(doc, "13.4", "Disjoint Set Union (DSU / Union-Find) with Path Compression")
    add_topic(doc, "13.5", "Kruskal’s Algorithm for Minimum Spanning Trees")

    add_chapter_header(doc, "Chapter 14: Dynamic Programming (DP)")
    add_topic(doc, "14.1", "Overlapping Subproblems and Optimal Substructure")
    add_topic(doc, "14.2", "Top-Down Memoization vs. Bottom-Up Tabulation")
    add_topic(doc, "14.3", "1D DP Patterns: Fibonacci, Climbing Stairs, and Minimum Coin Change")
    add_topic(doc, "14.4", "2D DP Patterns: 0/1 Knapsack Problem and Unique Grid Paths")
    add_topic(doc, "14.5", "DP on Strings: Longest Common Subsequence (LCS) and Edit Distance")

    doc.add_page_break()

    # =========================================================================
    # SUBJECT 2: DATABASE MANAGEMENT SYSTEMS (DBMS)
    # =========================================================================
    add_subject_header(doc, "Database Management Systems (DBMS)", "SUBJECT 2")
    add_reference_box(doc, [
        "Primary Standard Textbook: 'Database System Concepts' by Silberschatz, Korth, and Sudarshan (McGraw-Hill) & 'Database Management Systems' by Ramakrishnan and Gehrke.",
        "University Curriculums: Stanford CS 145 (Data Management and Data Systems) & UC Berkeley CS 186 (Introduction to Database Systems).",
        "Accreditation Standard: GATE Computer Science Databases Official Syllabus."
    ])

    add_part_header(doc, "PART ONE ■ RELATIONAL MODEL & SQL")
    add_chapter_header(doc, "Chapter 1: Introduction to Database Systems")
    add_topic(doc, "1.1", "File Systems vs. DBMS: Data Redundancy, Inconsistency, and Isolation")
    add_topic(doc, "1.2", "Three-Schema Architecture: Physical, Conceptual, and External Views")
    add_topic(doc, "1.3", "Data Independence: Logical vs. Physical Data Independence")
    add_topic(doc, "1.4", "DBMS Component Modules and Storage Architecture")

    add_chapter_header(doc, "Chapter 2: Relational Data Model & ER Modeling")
    add_topic(doc, "2.1", "Entity-Relationship (ER) Modeling: Entities, Attributes, Relationships")
    add_topic(doc, "2.2", "Cardinality Ratios and Participation Constraints")
    add_topic(doc, "2.3", "Mapping ER Diagrams to Relational Tables")
    add_topic(doc, "2.4", "Relational Concepts: Relations, Tuples, Attributes, Domains")
    add_topic(doc, "2.5", "Key Constraints: Candidate Keys, Primary Keys, Super Keys, Foreign Keys")

    add_chapter_header(doc, "Chapter 3: SQL Declarative Language")
    add_topic(doc, "3.1", "Data Definition Language (DDL): CREATE, ALTER, DROP, TRUNCATE")
    add_topic(doc, "3.2", "Data Manipulation Language (DML): INSERT, UPDATE, DELETE, SELECT")
    add_topic(doc, "3.3", "Grouping and Aggregations: GROUP BY, HAVING, and Window Functions")
    add_topic(doc, "3.4", "Relational Joins: Inner, Left Outer, Right Outer, Full, and Self Joins")
    add_topic(doc, "3.5", "Subqueries, Nested Correlated Queries, and Views")

    add_part_header(doc, "PART TWO ■ RELATIONAL ALGEBRA & NORMALIZATION")
    add_chapter_header(doc, "Chapter 4: Relational Algebra")
    add_topic(doc, "4.1", "Unary Operators: Selection (σ) and Projection (π)")
    add_topic(doc, "4.2", "Set Operations: Union (∪), Intersection (∩), Difference (-)")
    add_topic(doc, "4.3", "Binary Operators: Cartesian Product (×) and Natural Joins (⋈)")
    add_topic(doc, "4.4", "Division Operator (÷) and Tuple Relational Calculus (TRC)")

    add_chapter_header(doc, "Chapter 5: Database Normalization")
    add_topic(doc, "5.1", "Anomalies in Unnormalized Schemas: Insertion, Deletion, and Update")
    add_topic(doc, "5.2", "Functional Dependencies (FDs) and Armstrong’s Axioms")
    add_topic(doc, "5.3", "Attribute Closure Algorithms and Finding Candidate Keys")
    add_topic(doc, "5.4", "Minimal Covers and Canonical Covers of FDs")
    add_topic(doc, "5.5", "Normal Forms: First (1NF), Second (2NF), and Third (3NF)")
    add_topic(doc, "5.6", "Boyce-Codd Normal Form (BCNF)")
    add_topic(doc, "5.7", "Lossless-Join Decomposition and Dependency Preservation Verification")

    add_part_header(doc, "PART THREE ■ TRANSACTIONS, CONCURRENCY & INDEXING")
    add_chapter_header(doc, "Chapter 6: Transactions & Concurrency Control")
    add_topic(doc, "6.1", "Transaction States and the ACID Guarantees")
    add_topic(doc, "6.2", "Concurrency Anomalies: Dirty Reads, Lost Updates, Unrepeatable Reads")
    add_topic(doc, "6.3", "Schedules and Conflict Serializability: Precedence Graphs")
    add_topic(doc, "6.4", "View Serializability and Blind Writes")
    add_topic(doc, "6.5", "Lock-Based Concurrency: Shared (S) vs. Exclusive (X) Locks")
    add_topic(doc, "6.6", "Two-Phase Locking (2PL): Basic 2PL, Strict 2PL, and Rigorous 2PL")
    add_topic(doc, "6.7", "Deadlocks in DBMS: Wait-Die vs. Wound-Wait Prevention Schemes")

    add_chapter_header(doc, "Chapter 7: Failure Recovery Systems")
    add_topic(doc, "7.1", "Failure Classifications: Transaction, System Crash, and Disk Failure")
    add_topic(doc, "7.2", "Log-Based Recovery and the Write-Ahead Logging (WAL) Rule")
    add_topic(doc, "7.3", "Deferred vs. Immediate Database Modification")
    add_topic(doc, "7.4", "Checkpoints and the ARIES Recovery Protocol (Analysis, Redo, Undo)")

    add_chapter_header(doc, "Chapter 8: File Organization & B+ Tree Indexing")
    add_topic(doc, "8.1", "Physical Storage: Heap Files, Sorted Files, and Record Formats")
    add_topic(doc, "8.2", "Indexing Fundamentals: Clustered vs. Non-Clustered Indexes")
    add_topic(doc, "8.3", "Dense vs. Sparse Indexes")
    add_topic(doc, "8.4", "B-Tree Index Architecture and Search Invariants")
    add_topic(doc, "8.5", "B+ Tree Indexing: Node Splitting, Leaf Chains, and Range Scanning")
    add_topic(doc, "8.6", "Static Hashing vs. Extendible Dynamic Hashing")

    doc.add_page_break()

    # =========================================================================
    # SUBJECT 3: COMPUTER NETWORKS (CN)
    # =========================================================================
    add_subject_header(doc, "Computer Networks (CN)", "SUBJECT 3")
    add_reference_box(doc, [
        "Primary Standard Textbook: 'Computer Networking: A Top-Down Approach' by Kurose and Ross (Pearson) & 'Computer Networks' by Tanenbaum and Wetherall.",
        "University Curriculums: Stanford CS 144 (Introduction to Computer Networking) & MIT 6.02 (Digital Communication Systems).",
        "Accreditation Standard: GATE Computer Science Networks Official Syllabus."
    ])

    add_part_header(doc, "PART ONE ■ FOUNDATIONS & THE PHYSICAL / DATA LINK LAYER")
    add_chapter_header(doc, "Chapter 1: Introduction to Network Architecture")
    add_topic(doc, "1.1", "Network Core: Packet Switching vs. Circuit Switching")
    add_topic(doc, "1.2", "Network Performance Metrics: Transmission, Propagation, Queuing Delays")
    add_topic(doc, "1.3", "Throughput, Bottleneck Links, and Packet Loss")
    add_topic(doc, "1.4", "The 5-Layer Internet Protocol Stack vs. The OSI 7-Layer Model")
    add_topic(doc, "1.5", "Encapsulation Headers and Protocol Data Units (PDUs)")

    add_chapter_header(doc, "Chapter 2: Physical Layer & Data Link Layer Fundamentals")
    add_topic(doc, "2.1", "Guided vs. Unguided Transmission Media (Fiber, Copper, Radio)")
    add_topic(doc, "2.2", "Data Link Framing Techniques: Byte-Stuffing and Bit-Stuffing")
    add_topic(doc, "2.3", "Error Detection: Parity, Internet Checksum, and Cyclic Redundancy Check (CRC)")
    add_topic(doc, "2.4", "Elementary Flow Control: Stop-and-Wait Protocol")
    add_topic(doc, "2.5", "Sliding Window Protocols: Go-Back-N (GBN) and Selective Repeat (SR)")

    add_chapter_header(doc, "Chapter 3: Media Access Control (MAC) & Local Area Networks")
    add_topic(doc, "3.1", "Channel Partitioning Protocols: TDMA, FDMA, and CDMA")
    add_topic(doc, "3.2", "Random Access Protocols: ALOHA, Slotted ALOHA, and CSMA")
    add_topic(doc, "3.3", "CSMA/CD in Ethernet and Exponential Backoff Algorithm")
    add_topic(doc, "3.4", "Link-Layer Addressing: 48-bit MAC Addresses")
    add_topic(doc, "3.5", "Address Resolution Protocol (ARP) Mechanics")
    add_topic(doc, "3.6", "Ethernet Switches, Collision Domains, and Virtual LANs (VLANs)")

    add_part_header(doc, "PART TWO ■ THE NETWORK LAYER: DATA & CONTROL PLANE")
    add_chapter_header(doc, "Chapter 4: Network Layer Data Plane (IP Addressing)")
    add_topic(doc, "4.1", "Network Layer Functions: Forwarding vs. Routing")
    add_topic(doc, "4.2", "IPv4 Header Fields, Fragmentation, and Reassembly")
    add_topic(doc, "4.3", "Classful Addressing vs. Classless Inter-Domain Routing (CIDR)")
    add_topic(doc, "4.4", "Subnetting Math: Subnet Masks, Network IDs, and Broadcast Addresses")
    add_topic(doc, "4.5", "Network Address Translation (NAT) and Private RFC 1918 Ranges")
    add_topic(doc, "4.6", "Dynamic Host Configuration Protocol (DHCP) and the IPv6 Header Format")

    add_chapter_header(doc, "Chapter 5: Network Layer Control Plane (Routing Algorithms)")
    add_topic(doc, "5.1", "Static vs. Dynamic Adaptive Routing")
    add_topic(doc, "5.2", "Link-State Routing Algorithm (Dijkstra’s Shortest Path)")
    add_topic(doc, "5.3", "Distance Vector Routing Algorithm (Bellman-Ford Distributed Equation)")
    add_topic(doc, "5.4", "The Count-to-Infinity Problem and Split Horizon with Poison Reverse")
    add_topic(doc, "5.5", "Intra-AS Routing: Open Shortest Path First (OSPF)")
    add_topic(doc, "5.6", "Inter-AS Routing: Border Gateway Protocol (BGP) and Autonomous Systems")

    add_part_header(doc, "PART THREE ■ TRANSPORT & APPLICATION LAYERS")
    add_chapter_header(doc, "Chapter 6: Transport Layer Protocols (TCP & UDP)")
    add_topic(doc, "6.1", "Transport Layer Services: Process-to-Process Multiplexing and Demultiplexing")
    add_topic(doc, "6.2", "User Datagram Protocol (UDP): Connectionless Header and Real-Time Use Cases")
    add_topic(doc, "6.3", "Transmission Control Protocol (TCP): Connection-Oriented Guarantees")
    add_topic(doc, "6.4", "TCP 3-Way Handshake (SYN, SYN-ACK, ACK) and 4-Way Teardown")
    add_topic(doc, "6.5", "TCP Flow Control: Receiver Advertised Window (rwnd)")
    add_topic(doc, "6.6", "TCP Congestion Control: Slow Start, Congestion Avoidance, AIMD, Fast Retransmit")

    add_chapter_header(doc, "Chapter 7: Application Layer Services & Network Security")
    add_topic(doc, "7.1", "Client-Server Architecture vs. Peer-to-Peer (P2P) Systems")
    add_topic(doc, "7.2", "Domain Name System (DNS): Hierarchical Servers, Caching, and Records (A, CNAME, MX)")
    add_topic(doc, "7.3", "Hypertext Transfer Protocol (HTTP): HTTP/1.1 Pipelines, HTTP/2 Multiplexing, HTTP/3 (QUIC)")
    add_topic(doc, "7.4", "Email Architecture: SMTP, POP3, and IMAP")
    add_topic(doc, "7.5", "Network Security: Symmetric vs. Asymmetric Encryption, TLS/SSL Handshake, HTTPS")

    doc.add_page_break()

    # =========================================================================
    # SUBJECT 4: MACHINE LEARNING (ML)
    # =========================================================================
    add_subject_header(doc, "Machine Learning (ML)", "SUBJECT 4")
    add_reference_box(doc, [
        "Primary Standard Textbook: 'Pattern Recognition and Machine Learning' by Christopher M. Bishop (Springer) & 'Hands-On Machine Learning' by Aurélien Géron (O'Reilly).",
        "University Curriculums: Stanford CS 229 (Machine Learning by Andrew Ng) & UC Berkeley CS 189 (Introduction to Machine Learning).",
        "Accreditation Standard: ACM/IEEE Artificial Intelligence & Machine Learning Curricula."
    ])

    add_part_header(doc, "PART ONE ■ FOUNDATIONS OF MACHINE LEARNING")
    add_chapter_header(doc, "Chapter 1: Introduction to Learning Paradigms")
    add_topic(doc, "1.1", "What is Machine Learning? (Mitchell's Definition: Task T, Performance P, Experience E)")
    add_topic(doc, "1.2", "Supervised Learning vs. Unsupervised Learning vs. Reinforcement Learning")
    add_topic(doc, "1.3", "The ML Pipeline: Data Collection, Preprocessing, Feature Engineering, Training, Evaluation")
    add_topic(doc, "1.4", "Parametric vs. Non-Parametric Models")

    add_chapter_header(doc, "Chapter 2: Data Preprocessing & Feature Engineering")
    add_topic(doc, "2.1", "Feature Scaling: Min-Max Normalization vs. Z-Score Standardization")
    add_topic(doc, "2.2", "Handling Missing Data, Imputation, and Categorical Encoding (One-Hot, Ordinal)")
    add_topic(doc, "2.3", "Train, Validation, and Test Dataset Splitting")
    add_topic(doc, "2.4", "K-Fold Cross-Validation and Stratified Sampling")
    add_topic(doc, "2.5", "Dimensionality Reduction Foundations: Principal Component Analysis (PCA)")

    add_part_header(doc, "PART TWO ■ SUPERVISED LEARNING: REGRESSION & CLASSIFICATION")
    add_chapter_header(doc, "Chapter 3: Linear & Polynomial Regression")
    add_topic(doc, "3.1", "Simple Linear Regression: Hypothesis Function and Residuals")
    add_topic(doc, "3.2", "Cost Function: Mean Squared Error (MSE) Optimization")
    add_topic(doc, "3.3", "Optimization via Gradient Descent (Batch, Stochastic, Mini-Batch)")
    add_topic(doc, "3.4", "The Normal Equation Closed-Form Solution")
    add_topic(doc, "3.5", "Polynomial Regression and Non-Linear Curve Fitting")

    add_chapter_header(doc, "Chapter 4: Classification & Logistic Regression")
    add_topic(doc, "4.1", "Classification Problem Formulation and Decision Boundaries")
    add_topic(doc, "4.2", "Logistic Regression: The Sigmoid Activation Function")
    add_topic(doc, "4.3", "Log-Loss (Binary Cross-Entropy) Cost Function")
    add_topic(doc, "4.4", "Multiclass Classification: One-vs-Rest (OvR) and Softmax Regression")
    add_topic(doc, "4.5", "Evaluation Metrics: Confusion Matrix, Accuracy, Precision, Recall, F1-Score, and ROC-AUC")

    add_chapter_header(doc, "Chapter 5: Generalization & Regularization")
    add_topic(doc, "5.1", "Overfitting vs. Underfitting: The Bias-Variance Tradeoff")
    add_topic(doc, "5.2", "L2 Regularization (Ridge Regression): Weight Shrinkage")
    add_topic(doc, "5.3", "L1 Regularization (Lasso Regression): Sparsity and Feature Selection")
    add_topic(doc, "5.4", "ElasticNet Regularization and Hyperparameter Tuning (Grid Search vs. Random Search)")

    add_part_header(doc, "PART THREE ■ NON-PARAMETRIC, TREE & ENSEMBLE MODELS")
    add_chapter_header(doc, "Chapter 6: Instance-Based & Probabilistic Models")
    add_topic(doc, "6.1", "K-Nearest Neighbors (KNN): Distance Metrics (Euclidean, Manhattan) and Choosing K")
    add_topic(doc, "6.2", "The Curse of Dimensionality in Distance-Based Models")
    add_topic(doc, "6.3", "Bayes' Theorem and Conditional Probability")
    add_topic(doc, "6.4", "Naive Bayes Classifier: Feature Independence Assumption and Text Classification")

    add_chapter_header(doc, "Chapter 7: Decision Trees")
    add_topic(doc, "7.1", "Decision Tree Architecture: Root, Decision Nodes, and Leaf Classifications")
    add_topic(doc, "7.2", "Splitting Criteria: Gini Impurity vs. Entropy & Information Gain (ID3 / CART)")
    add_topic(doc, "7.3", "Continuous Feature Splitting Thresholds")
    add_topic(doc, "7.4", "Overfitting in Trees: Maximum Depth, Minimum Sample Split, and Pruning")

    add_chapter_header(doc, "Chapter 8: Ensemble Learning & Random Forests")
    add_topic(doc, "8.1", "The Wisdom of Crowds: Ensemble Diversity and Error Reduction")
    add_topic(doc, "8.2", "Bootstrap Aggregating (Bagging): Random Sampling with Replacement")
    add_topic(doc, "8.3", "Random Forest Classifier: Feature Subsampling (sqrt(p)) and Out-of-Bag (OOB) Evaluation")
    add_topic(doc, "8.4", "Boosting Fundamentals: Sequential Weak Learners")
    add_topic(doc, "8.5", "AdaBoost, Gradient Boosting (GBM), and XGBoost")

    add_part_header(doc, "PART FOUR ■ SUPPORT VECTOR MACHINES & NEURAL NETWORKS")
    add_chapter_header(doc, "Chapter 9: Support Vector Machines (SVM)")
    add_topic(doc, "9.1", "Maximum Margin Classifiers and Hyperplanes")
    add_topic(doc, "9.2", "Hard-Margin vs. Soft-Margin SVM (C Parameter)")
    add_topic(doc, "9.3", "Dual Formulation and Support Vectors")
    add_topic(doc, "9.4", "The Kernel Trick: Transforming Linear into Non-Linear Space (RBF, Polynomial)")

    add_chapter_header(doc, "Chapter 10: Introduction to Deep Learning")
    add_topic(doc, "10.1", "Biological vs. Artificial Neurons: The Perceptron Model")
    add_topic(doc, "10.2", "Multilayer Perceptrons (MLP) and Non-Linear Activation Functions (ReLU, Sigmoid, Tanh)")
    add_topic(doc, "10.3", "Forward Propagation and Loss Functions")
    add_topic(doc, "10.4", "Backpropagation: The Chain Rule of Calculus and Gradient Flow")
    add_topic(doc, "10.5", "Modern Optimizers: Momentum, RMSprop, and Adam")

    # Save to disk
    doc.save(output_path)
    print(f"Document successfully created at: {output_path}")

if __name__ == "__main__":
    downloads_dir = r"C:\Users\HP\Downloads"
    target_file = os.path.join(downloads_dir, "Computer_Science_Master_Curriculum_Index.docx")
    build_document(target_file)
