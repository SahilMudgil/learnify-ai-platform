import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

// =========================================================================
// 1. RELATIONAL SCHEMA & FOREIGN KEY RELATIONSHIP VISUAL
// =========================================================================
export interface SchemaTableColumn {
  name: string;
  type: string;
  isPk?: boolean;
  isFk?: boolean;
  references?: string;
}

export interface SchemaTable {
  name: string;
  columns: SchemaTableColumn[];
}

export interface RelationalSchemaVisualProps {
  visual_data?: {
    title?: string;
    tables?: SchemaTable[];
    normal_form?: string;
    invariant?: string;
  };
  text?: string;
}

export const RelationalSchemaVisual: React.FC<RelationalSchemaVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.12) * 3;
  const title = visual_data?.title || text || "Relational Schema Architecture: Normalized Tables & Keys";
  const normalForm = visual_data?.normal_form || "3NF / BCNF Normalized";

  const defaultTables: SchemaTable[] = [
    {
      name: "users",
      columns: [
        { name: "id", type: "BIGSERIAL", isPk: true },
        { name: "email", type: "VARCHAR(255)" },
        { name: "full_name", type: "VARCHAR(100)" },
        { name: "created_at", type: "TIMESTAMPTZ" },
      ],
    },
    {
      name: "orders",
      columns: [
        { name: "id", type: "BIGSERIAL", isPk: true },
        { name: "user_id", type: "BIGINT", isFk: true, references: "users.id" },
        { name: "status", type: "VARCHAR(32)" },
        { name: "total_amount", type: "NUMERIC(10,2)" },
      ],
    },
    {
      name: "order_items",
      columns: [
        { name: "order_id", type: "BIGINT", isPk: true, isFk: true, references: "orders.id" },
        { name: "item_id", type: "BIGINT", isPk: true },
        { name: "quantity", type: "INT" },
        { name: "unit_price", type: "NUMERIC(10,2)" },
      ],
    },
  ];

  const tables = visual_data?.tables || defaultTables;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "22px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "35px 45px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "100%",
          maxWidth: "1480px",
        }}
      >
        {/* Tables Container with Relational Connector Ribbons */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "28px", position: "relative" }}>
          {tables.map((table, tIdx) => (
            <div
              key={tIdx}
              style={{
                flex: 1,
                backgroundColor: "rgba(30, 41, 59, 0.8)",
                border: "2px solid rgba(148, 163, 184, 0.2)",
                borderRadius: "18px",
                overflow: "hidden",
                boxShadow: "0 15px 30px rgba(0, 0, 0, 0.4)",
              }}
            >
              {/* Table Header */}
              <div
                style={{
                  backgroundColor: tIdx === 0 ? "rgba(56, 189, 248, 0.2)" : tIdx === 1 ? "rgba(168, 85, 247, 0.2)" : "rgba(16, 185, 129, 0.2)",
                  borderBottom: "1.5px solid rgba(255, 255, 255, 0.1)",
                  padding: "14px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span style={{ fontSize: "20px" }}>🗄️</span>
                  <span style={{ fontSize: "20px", fontWeight: 800, color: "#f8fafc", fontFamily: "monospace" }}>
                    {table.name}
                  </span>
                </div>
                <span style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>
                  Relation
                </span>
              </div>

              {/* Table Columns List */}
              <div style={{ display: "flex", flexDirection: "column" }}>
                {table.columns.map((col, cIdx) => (
                  <div
                    key={cIdx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 18px",
                      borderBottom: cIdx < table.columns.length - 1 ? "1px solid rgba(255, 255, 255, 0.05)" : "none",
                      backgroundColor: col.isPk ? "rgba(245, 158, 11, 0.08)" : col.isFk ? "rgba(56, 189, 248, 0.08)" : "transparent",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      {col.isPk && <span title="Primary Key" style={{ fontSize: "14px" }}>🔑</span>}
                      {col.isFk && <span title="Foreign Key" style={{ fontSize: "14px" }}>🔗</span>}
                      <span
                        style={{
                          fontSize: "15px",
                          fontWeight: col.isPk || col.isFk ? 800 : 500,
                          color: col.isPk ? "#fbbf24" : col.isFk ? "#38bdf8" : "#e2e8f0",
                          fontFamily: "monospace",
                        }}
                      >
                        {col.name}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "12px", color: "#64748b", fontFamily: "monospace" }}>
                        {col.type}
                      </span>
                      {col.references && (
                        <span style={{ fontSize: "11px", color: "#38bdf8", backgroundColor: "rgba(56, 189, 248, 0.15)", padding: "2px 6px", borderRadius: "6px" }}>
                          ➔ {col.references}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Relational Integrity & Normalization Invariant Banner */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1.5fr 1fr", gap: "16px" }}>
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(56, 189, 248, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Schema Normalization</div>
            <div style={{ fontSize: "18px", color: "#38bdf8", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              {normalForm}
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(16, 185, 129, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Referential Integrity Rule</div>
            <div style={{ fontSize: "15px", color: "#10b981", fontFamily: "monospace", fontWeight: 700, marginTop: "4px" }}>
              FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE RESTRICT
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(251, 191, 36, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Anomaly Prevention</div>
            <div style={{ fontSize: "15px", color: "#fbbf24", fontWeight: 700, marginTop: "4px" }}>
              Zero Redundancy / Lossless Join
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 2. B+ TREE INDEX & RANGE SCAN VISUAL
// =========================================================================
export interface BPlusTreeProps {
  visual_data?: {
    title?: string;
    root_keys?: number[];
    search_key?: number;
    scan_range?: string;
  };
  text?: string;
}

export const BPlusTreeIndexVisual: React.FC<BPlusTreeProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const title = visual_data?.title || text || "Database Storage Engines: B+ Tree Multi-Level Indexing";

  // Search key animation: traverses from root -> internal -> leaf -> linked scan
  const searchKey = visual_data?.search_key ?? 35;
  const leafStep = Math.floor(frame / 22) % 4;

  const rootKeys = visual_data?.root_keys || [50];
  const internalNodes = [
    { keys: [20], range: "Key < 50" },
    { keys: [75], range: "Key ≥ 50" },
  ];

  const leafNodes = [
    { keys: [5, 12, 18], active: leafStep === 0 },
    { keys: [25, 35, 42], active: leafStep === 1 },
    { keys: [55, 63, 70], active: leafStep === 2 },
    { keys: [80, 88, 95], active: leafStep === 3 },
  ];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "22px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "35px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          width: "100%",
          maxWidth: "1480px",
        }}
      >
        {/* Tree Tier 1: Root Node */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 800, letterSpacing: "1px" }}>
            Tier 1: Root Page (In RAM Buffer Pool)
          </div>
          <div
            style={{
              backgroundColor: "rgba(56, 189, 248, 0.2)",
              border: "2.5px solid #38bdf8",
              borderRadius: "14px",
              padding: "10px 30px",
              display: "flex",
              gap: "20px",
              boxShadow: "0 0 20px rgba(56, 189, 248, 0.3)",
            }}
          >
            {rootKeys.map((k, idx) => (
              <span key={idx} style={{ fontSize: "24px", fontWeight: 900, color: "#f8fafc", fontFamily: "monospace" }}>
                [ Key: {k} ]
              </span>
            ))}
          </div>
        </div>

        {/* Tree Tier 2: Internal Routing Nodes */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 800, letterSpacing: "1px" }}>
            Tier 2: Internal Index Routing Pages
          </div>
          <div style={{ display: "flex", justifyContent: "center", gap: "120px", width: "100%" }}>
            {internalNodes.map((inode, iIdx) => (
              <div
                key={iIdx}
                style={{
                  backgroundColor: "rgba(168, 85, 247, 0.15)",
                  border: "2px solid #a855f7",
                  borderRadius: "14px",
                  padding: "10px 24px",
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "20px", fontWeight: 800, color: "#f8fafc", fontFamily: "monospace" }}>
                  {inode.keys.map((k) => `[ ${k} ]`).join(" ")}
                </div>
                <div style={{ fontSize: "11px", color: "#a855f7", marginTop: "4px" }}>{inode.range}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Tree Tier 3: Leaf Pages Linked Horizontally */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
          <div style={{ fontSize: "12px", color: "#10b981", textTransform: "uppercase", fontWeight: 800, letterSpacing: "1px" }}>
            Tier 3: Leaf Pages (Data Records & Doubly-Linked Chain ⇄ for O(log N) + Range Scans)
          </div>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "14px", width: "100%" }}>
            {leafNodes.map((leaf, lIdx) => (
              <React.Fragment key={lIdx}>
                <div
                  style={{
                    backgroundColor: leaf.active ? "rgba(16, 185, 129, 0.25)" : "rgba(30, 41, 59, 0.7)",
                    border: `2px solid ${leaf.active ? "#10b981" : "rgba(255, 255, 255, 0.15)"}`,
                    borderRadius: "14px",
                    padding: "12px 18px",
                    boxShadow: leaf.active ? "0 0 25px rgba(16, 185, 129, 0.5)" : "none",
                    transform: leaf.active ? "scale(1.05)" : "scale(1)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ fontSize: "11px", color: "#94a3b8", marginBottom: "4px", textAlign: "center" }}>
                    Leaf #{lIdx + 1}
                  </div>
                  <div style={{ display: "flex", gap: "8px" }}>
                    {leaf.keys.map((k, kIdx) => (
                      <span
                        key={kIdx}
                        style={{
                          backgroundColor: k === searchKey ? "#f59e0b" : "rgba(15, 23, 42, 0.8)",
                          color: k === searchKey ? "#0f172a" : "#f8fafc",
                          padding: "4px 8px",
                          borderRadius: "6px",
                          fontWeight: 800,
                          fontSize: "16px",
                          fontFamily: "monospace",
                        }}
                      >
                        {k}
                      </span>
                    ))}
                  </div>
                </div>

                {lIdx < leafNodes.length - 1 && (
                  <span style={{ fontSize: "22px", color: "#10b981", fontWeight: 900 }}>⇄</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Live Index Invariants & Complexity Matrix */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.2fr", gap: "16px" }}>
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(56, 189, 248, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Point Lookup Complexity</div>
            <div style={{ fontSize: "20px", color: "#38bdf8", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              O(log_B N) = 3 to 4 Disk I/Os
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(16, 185, 129, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Range Scan Performance</div>
            <div style={{ fontSize: "20px", color: "#10b981", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              O(log N + K) Sequential Leaves
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(251, 191, 36, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>High Fanout Invariant</div>
            <div style={{ fontSize: "16px", color: "#fbbf24", fontWeight: 700, marginTop: "4px" }}>
              B=100 ➔ 1 Billion rows indexed in height 4
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 3. SQL JOIN MECHANICS VISUAL (INNER JOIN / LEFT JOIN)
// =========================================================================
export interface SQLJoinVisualProps {
  visual_data?: {
    title?: string;
    join_type?: "INNER JOIN" | "LEFT OUTER JOIN" | "FULL OUTER JOIN";
  };
  text?: string;
}

export const SQLJoinVisual: React.FC<SQLJoinVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const joinType = visual_data?.join_type || "INNER JOIN";
  const title = visual_data?.title || text || `SQL Execution Engine: ${joinType} Mechanics`;

  // Left Table: Employees
  const employees = [
    { id: 101, name: "Alice Chen", dept_id: 10 },
    { id: 102, name: "Bob Kumar", dept_id: 20 },
    { id: 103, name: "Carol Davis", dept_id: 10 },
    { id: 104, name: "David Kim", dept_id: 99 }, // Unmatched dept
  ];

  // Right Table: Departments
  const departments = [
    { dept_id: 10, dept_name: "Engineering" },
    { dept_id: 20, dept_name: "Product Design" },
    { dept_id: 30, dept_name: "Research" }, // Unmatched employee
  ];

  // Result Set based on Join Type
  const matchedTuples = [
    { emp_id: 101, name: "Alice Chen", dept: "Engineering", match: true },
    { emp_id: 102, name: "Bob Kumar", dept: "Product Design", match: true },
    { emp_id: 103, name: "Carol Davis", dept: "Engineering", match: true },
  ];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "22px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "35px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "100%",
          maxWidth: "1480px",
        }}
      >
        {/* Dual Input Tables */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "24px", alignItems: "center" }}>
          {/* Table A: Employees */}
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", borderRadius: "16px", border: "1.5px solid rgba(56, 189, 248, 0.3)", overflow: "hidden" }}>
            <div style={{ backgroundColor: "rgba(56, 189, 248, 0.2)", padding: "10px 18px", fontWeight: 800, color: "#38bdf8", fontFamily: "monospace" }}>
              Table A: employees (Left Relation)
            </div>
            {employees.map((e, idx) => (
              <div key={idx} style={{ display: "flex", justifyContent: "space-between", padding: "8px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", fontFamily: "monospace", fontSize: "14px" }}>
                <span>ID: {e.id} | {e.name}</span>
                <span style={{ color: e.dept_id === 99 ? "#f43f5e" : "#38bdf8", fontWeight: 700 }}>dept_id: {e.dept_id}</span>
              </div>
            ))}
          </div>

          {/* Join Symbol Center */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "36px", color: "#38bdf8", fontWeight: 900 }}>⋈</span>
            <span style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "monospace", fontWeight: 800 }}>ON A.dept_id = B.dept_id</span>
          </div>

          {/* Table B: Departments */}
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.8)", borderRadius: "16px", border: "1.5px solid rgba(168, 85, 247, 0.3)", overflow: "hidden" }}>
            <div style={{ backgroundColor: "rgba(168, 85, 247, 0.2)", padding: "10px 18px", fontWeight: 800, color: "#a855f7", fontFamily: "monospace" }}>
              Table B: departments (Right Relation)
            </div>
            {departments.map((d, idx) => (
              <div key={idx} style={{ display: "flex", justifyContent: "space-between", padding: "8px 18px", borderBottom: "1px solid rgba(255,255,255,0.05)", fontFamily: "monospace", fontSize: "14px" }}>
                <span style={{ color: "#a855f7", fontWeight: 700 }}>dept_id: {d.dept_id}</span>
                <span>{d.dept_name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Resulting Joined Relation */}
        <div style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", border: "2px solid #10b981", borderRadius: "16px", padding: "16px 24px" }}>
          <div style={{ fontSize: "14px", fontWeight: 800, color: "#10b981", textTransform: "uppercase", marginBottom: "10px", letterSpacing: "1px" }}>
            ✓ Output Joined Relation ({joinType} Result Set)
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "12px" }}>
            {matchedTuples.map((t, idx) => (
              <div key={idx} style={{ backgroundColor: "rgba(15, 23, 42, 0.8)", borderRadius: "10px", padding: "10px 16px", fontFamily: "monospace", fontSize: "13px" }}>
                <div style={{ color: "#f8fafc", fontWeight: 700 }}>Emp: {t.name} (ID: {t.emp_id})</div>
                <div style={{ color: "#10b981", marginTop: "4px" }}>➔ Dept: {t.dept}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Algorithm Strategy Banner */}
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#94a3b8", backgroundColor: "rgba(10, 15, 30, 0.6)", padding: "12px 24px", borderRadius: "12px" }}>
          <div>⚡ <strong>Hash Join:</strong> O(M + N) with in-memory hash table on build input</div>
          <div>🔍 <strong>Nested Loop Join:</strong> O(M × N) fallback for un-indexed relations</div>
          <div>📊 <strong>Merge Join:</strong> O(M log M + N log N) for pre-sorted inputs</div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 4. ACID TRANSACTIONS & WRITE-AHEAD LOG (WAL) LIFECYCLE VISUAL
// =========================================================================
export interface ACIDTransactionProps {
  visual_data?: {
    title?: string;
    isolation_level?: string;
  };
  text?: string;
}

export const ACIDTransactionWALVisual: React.FC<ACIDTransactionProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const title = visual_data?.title || text || "Transaction Engine: ACID Guarantees & Write-Ahead Log (WAL)";
  const isolation = visual_data?.isolation_level || "SERIALIZABLE";

  // Cycle animation through 4 stages: 0=Begin, 1=Buffer Dirty, 2=WAL Flush, 3=Committed
  const step = Math.floor(frame / 20) % 4;

  const acidPillars = [
    { letter: "A", name: "Atomicity", desc: "All operations commit or abort cleanly via undo log rollback.", color: "#38bdf8" },
    { letter: "C", name: "Consistency", desc: "Database transitions from one valid state to another obeying schema constraints.", color: "#10b981" },
    { letter: "I", name: "Isolation", desc: `Concurrent transactions execute as if sequential (${isolation}).`, color: "#a855f7" },
    { letter: "D", name: "Durability", desc: "Committed updates survive power loss via fsync to Write-Ahead Log.", color: "#f59e0b" },
  ];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "22px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "35px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "100%",
          maxWidth: "1480px",
        }}
      >
        {/* WAL Flow Diagram */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr", gap: "16px", alignItems: "center" }}>
          {/* Stage 1: Client Transaction */}
          <div style={{ backgroundColor: step === 0 ? "rgba(56, 189, 248, 0.25)" : "rgba(30, 41, 59, 0.7)", border: `2px solid ${step === 0 ? "#38bdf8" : "rgba(255,255,255,0.1)"}`, borderRadius: "16px", padding: "16px" }}>
            <div style={{ fontSize: "12px", color: "#38bdf8", fontWeight: 800 }}>1. SQL TRANSACTION</div>
            <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#f8fafc", marginTop: "8px", lineHeight: 1.4 }}>
              BEGIN;<br />
              UPDATE accts<br />
              SET bal = bal - 100;<br />
              COMMIT;
            </div>
          </div>

          {/* Stage 2: In-Memory Dirty Page */}
          <div style={{ backgroundColor: step === 1 ? "rgba(245, 158, 11, 0.25)" : "rgba(30, 41, 59, 0.7)", border: `2px solid ${step === 1 ? "#f59e0b" : "rgba(255,255,255,0.1)"}`, borderRadius: "16px", padding: "16px" }}>
            <div style={{ fontSize: "12px", color: "#f59e0b", fontWeight: 800 }}>2. BUFFER POOL (RAM)</div>
            <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#f8fafc", marginTop: "8px", lineHeight: 1.4 }}>
              Dirty Page #4096<br />
              In-Memory Modified<br />
              Not Yet on Disk
            </div>
          </div>

          {/* Stage 3: Sequential WAL Disk Flush */}
          <div style={{ backgroundColor: step === 2 ? "rgba(168, 85, 247, 0.25)" : "rgba(30, 41, 59, 0.7)", border: `2px solid ${step === 2 ? "#a855f7" : "rgba(255,255,255,0.1)"}`, borderRadius: "16px", padding: "16px" }}>
            <div style={{ fontSize: "12px", color: "#a855f7", fontWeight: 800 }}>3. WAL FLUSH (DISK)</div>
            <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#f8fafc", marginTop: "8px", lineHeight: 1.4 }}>
              Append LSN #8912<br />
              Sequential fsync()<br />
              Guarantees Durability
            </div>
          </div>

          {/* Stage 4: Tablespace Checkpoint */}
          <div style={{ backgroundColor: step === 3 ? "rgba(16, 185, 129, 0.25)" : "rgba(30, 41, 59, 0.7)", border: `2px solid ${step === 3 ? "#10b981" : "rgba(255,255,255,0.1)"}`, borderRadius: "16px", padding: "16px" }}>
            <div style={{ fontSize: "12px", color: "#10b981", fontWeight: 800 }}>4. CHECKPOINT</div>
            <div style={{ fontFamily: "monospace", fontSize: "13px", color: "#f8fafc", marginTop: "8px", lineHeight: 1.4 }}>
              Data Tablespace Page<br />
              Flushed Asynchronously<br />
              Crash Recovery Ready
            </div>
          </div>
        </div>

        {/* The 4 Pillars of ACID */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          {acidPillars.map((p, idx) => (
            <div
              key={idx}
              style={{
                backgroundColor: "rgba(30, 41, 59, 0.7)",
                border: `1.5px solid ${p.color}`,
                borderRadius: "16px",
                padding: "16px 20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                <span style={{ backgroundColor: p.color, color: "#0f172a", width: "28px", height: "28px", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: "16px" }}>
                  {p.letter}
                </span>
                <span style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc" }}>{p.name}</span>
              </div>
              <p style={{ fontSize: "13px", color: "#cbd5e1", lineHeight: 1.4, margin: 0 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
