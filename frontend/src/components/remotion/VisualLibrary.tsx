import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";

// =========================================================================
// 1. ARRAY & MEMORY VISUALIZER (For Arrays, Binary Search, Sequences)
// =========================================================================
export interface ArrayVisualProps {
  visual_data?: {
    title?: string;
    items?: Array<{ index: number; value: string | number; address?: string; status?: "normal" | "active" | "target" | "eliminated" }>;
    pointers?: Array<{ label: string; index: number; color?: string }>;
    target?: string | number;
    explanation?: string;
  };
  text?: string;
}

export const ArrayMemoryVisual: React.FC<ArrayVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const pulse = Math.sin(frame * 0.15) * 4;

  const title = visual_data?.title || text || "Contiguous Sequence in Memory";
  const items = visual_data?.items || [
    { index: 0, value: 12, address: "0x1000", status: "eliminated" },
    { index: 1, value: 24, address: "0x1004", status: "eliminated" },
    { index: 2, value: 37, address: "0x1008", status: "active" },
    { index: 3, value: 45, address: "0x100C", status: "target" },
    { index: 4, value: 68, address: "0x1010", status: "active" },
    { index: 5, value: 89, address: "0x1014", status: "normal" },
    { index: 6, value: 99, address: "0x1018", status: "normal" },
  ];

  const pointers = visual_data?.pointers || [
    { label: "Low", index: 2, color: "#38bdf8" },
    { label: "Mid", index: 3, color: "#f59e0b" },
    { label: "High", index: 4, color: "#ec4899" },
  ];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "35px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      {/* Main Memory Ribbon Card */}
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "50px 60px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
          {items.map((item, idx) => {
            const isTarget = item.status === "target";
            const isEliminated = item.status === "eliminated";
            const isActive = item.status === "active";

            let borderColor = "rgba(255, 255, 255, 0.15)";
            let bgColor = "rgba(30, 41, 59, 0.8)";
            let textColor = "#f8fafc";

            if (isTarget) {
              borderColor = "#10b981";
              bgColor = "rgba(16, 185, 129, 0.25)";
              textColor = "#34d399";
            } else if (isEliminated) {
              borderColor = "rgba(100, 116, 139, 0.2)";
              bgColor = "rgba(15, 23, 42, 0.5)";
              textColor = "#64748b";
            } else if (isActive) {
              borderColor = "#38bdf8";
              bgColor = "rgba(56, 189, 248, 0.15)";
            }

            return (
              <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "120px" }}>
                {/* Pointer indicator if pointing to this index */}
                <div style={{ height: "45px", display: "flex", gap: "6px", alignItems: "center" }}>
                  {pointers
                    .filter((p) => p.index === item.index)
                    .map((p, pIdx) => (
                      <div
                        key={pIdx}
                        style={{
                          backgroundColor: p.color || "#38bdf8",
                          color: "#0f172a",
                          padding: "3px 10px",
                          borderRadius: "8px",
                          fontSize: "16px",
                          fontWeight: 800,
                          transform: `translateY(${pulse}px)`,
                          boxShadow: `0 4px 12px ${p.color || "#38bdf8"}66`,
                        }}
                      >
                        {p.label} ↓
                      </div>
                    ))}
                </div>

                {/* Memory Cell Box */}
                <div
                  style={{
                    width: "100%",
                    height: "100px",
                    backgroundColor: bgColor,
                    border: `3px solid ${borderColor}`,
                    borderRadius: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "36px",
                    fontWeight: 800,
                    color: textColor,
                    boxShadow: isTarget ? "0 0 25px rgba(16, 185, 129, 0.5)" : "none",
                    transform: `scale(${progress})`,
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.value}
                </div>

                {/* Index & Hex Address Label */}
                <div style={{ marginTop: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "16px", color: "#38bdf8", fontWeight: 700 }}>
                    Idx [{item.index}]
                  </div>
                  {item.address && (
                    <div style={{ fontSize: "12px", color: "#64748b", fontFamily: "monospace" }}>
                      {item.address}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Legend / Status Ribbon */}
        <div
          style={{
            display: "flex",
            gap: "28px",
            marginTop: "16px",
            padding: "10px 24px",
            backgroundColor: "rgba(30, 41, 59, 0.6)",
            borderRadius: "12px",
            border: "1px solid rgba(255, 255, 255, 0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", color: "#cbd5e1" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#38bdf8" }} />
            Active Sub-range
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", color: "#cbd5e1" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#10b981" }} />
            Match / Target
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "16px", color: "#cbd5e1" }}>
            <span style={{ width: "12px", height: "12px", borderRadius: "3px", backgroundColor: "#64748b" }} />
            Pruned / Inactive
          </div>
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 1.5 QUEUE & FIFO DATA STRUCTURE VISUALIZER (For Queues, Ring Buffers, Deque)
// =========================================================================
export interface QueueItem {
  value: string | number;
  label?: string;
  status?: "front" | "rear" | "active" | "normal";
  index?: number;
}

export interface QueueVisualProps {
  visual_data?: {
    title?: string;
    items?: QueueItem[];
    stages?: any[];
    front_label?: string;
    rear_label?: string;
    direction_label?: string;
    status?: string;
    is_circular?: boolean;
  };
  text?: string;
}

export const QueueStructureVisual: React.FC<QueueVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const pulse = Math.sin(frame * 0.15) * 4;

  const title = visual_data?.title || text || "Queue Data Structure (FIFO)";

  // Parse items from either items array or stages array
  const rawItems = visual_data?.items && visual_data.items.length > 0
    ? visual_data.items
    : visual_data?.stages && visual_data.stages.length > 0
    ? visual_data.stages.map((s: any, i: number, arr: any[]) => ({
        value: s.label?.replace(/^(Enqueue|Dequeue|Slot|\d+\.|\s*\[|\]|\s*\(.*?\))/gi, "").trim() || `Item ${i + 1}`,
        label: s.subtitle || s.badge || (i === 0 ? "Front" : i === arr.length - 1 ? "Rear" : `Slot ${i}`),
        status: i === 0 ? "front" : i === arr.length - 1 ? "rear" : "normal",
        index: i,
      }))
    : [
        { value: "Item [10]", label: "Front (Head)", status: "front", index: 0 },
        { value: "Item [20]", label: "Waiting", status: "normal", index: 1 },
        { value: "Item [30]", label: "Waiting", status: "normal", index: 2 },
        { value: "Item [40]", label: "Rear (Tail)", status: "rear", index: 3 },
      ];

  const items = rawItems;
  const frontIdx = 0;
  const rearIdx = items.length - 1;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      {/* Main Queue Stage Card */}
      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "36px 45px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "20px",
          maxWidth: "1480px",
          width: "100%",
        }}
      >
        {/* Top Operational Direction Banner */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "1150px",
            backgroundColor: "rgba(30, 41, 59, 0.6)",
            border: "1.5px solid rgba(56, 189, 248, 0.25)",
            borderRadius: "14px",
            padding: "10px 24px",
            fontSize: "18px",
            fontWeight: 700,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#34d399" }}>
            <span style={{ fontSize: "22px" }}>📤</span>
            <span>DEQUEUE (Exit from Front)</span>
          </div>

          <div style={{ color: "#94a3b8", display: "flex", alignItems: "center", gap: "8px", fontSize: "16px" }}>
            <span>←</span>
            <span>Direction of FIFO Stream Flow</span>
            <span>←</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#f59e0b" }}>
            <span>ENQUEUE (Enter at Rear)</span>
            <span style={{ fontSize: "22px" }}>📥</span>
          </div>
        </div>

        {/* Horizontal Queue Item Boxes */}
        <div style={{ display: "flex", gap: "18px", alignItems: "center", marginTop: "10px" }}>
          {items.map((item: any, idx: number) => {
            const isFront = idx === frontIdx || item.status === "front";
            const isRear = idx === rearIdx || item.status === "rear";

            let borderColor = "rgba(255, 255, 255, 0.15)";
            let bgColor = "rgba(30, 41, 59, 0.8)";
            let textColor = "#f8fafc";
            let pointerBadge = null;

            if (isFront) {
              borderColor = "#10b981";
              bgColor = "rgba(16, 185, 129, 0.22)";
              textColor = "#34d399";
              pointerBadge = (
                <div
                  style={{
                    backgroundColor: "#10b981",
                    color: "#0f172a",
                    padding: "4px 14px",
                    borderRadius: "8px",
                    fontSize: "15px",
                    fontWeight: 900,
                    transform: `translateY(${pulse}px)`,
                    boxShadow: "0 0 15px rgba(16, 185, 129, 0.7)",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span>Front Pointer</span>
                  <span>↓</span>
                </div>
              );
            } else if (isRear) {
              borderColor = "#f59e0b";
              bgColor = "rgba(245, 158, 11, 0.22)";
              textColor = "#fbbf24";
              pointerBadge = (
                <div
                  style={{
                    backgroundColor: "#f59e0b",
                    color: "#0f172a",
                    padding: "4px 14px",
                    borderRadius: "8px",
                    fontSize: "15px",
                    fontWeight: 900,
                    transform: `translateY(${pulse}px)`,
                    boxShadow: "0 0 15px rgba(245, 158, 11, 0.7)",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <span>Rear Pointer</span>
                  <span>↓</span>
                </div>
              );
            }

            return (
              <React.Fragment key={idx}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "160px" }}>
                  {/* Top Pointer Badge Slot */}
                  <div style={{ height: "46px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {pointerBadge}
                  </div>

                  {/* Queue Element Box */}
                  <div
                    style={{
                      width: "100%",
                      height: "110px",
                      backgroundColor: bgColor,
                      border: `3px solid ${borderColor}`,
                      borderRadius: "18px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "26px",
                      fontWeight: 800,
                      color: textColor,
                      boxShadow: isFront
                        ? "0 0 30px rgba(16, 185, 129, 0.45)"
                        : isRear
                        ? "0 0 30px rgba(245, 158, 11, 0.45)"
                        : "0 10px 25px rgba(0, 0, 0, 0.4)",
                      transform: `scale(${progress})`,
                      transition: "all 0.2s ease",
                      gap: "4px",
                    }}
                  >
                    <span>{item.value}</span>
                  </div>

                  {/* Role Label & Index */}
                  <div style={{ marginTop: "10px", textAlign: "center" }}>
                    <div style={{ fontSize: "16px", color: isFront ? "#34d399" : isRear ? "#fbbf24" : "#94a3b8", fontWeight: 700 }}>
                      {item.label || `Slot [${idx}]`}
                    </div>
                    <div style={{ fontSize: "13px", color: "#64748b", fontFamily: "monospace" }}>
                      Index: {item.index !== undefined ? item.index : idx}
                    </div>
                  </div>
                </div>

                {/* Arrow between items pointing left towards Front */}
                {idx < items.length - 1 && (
                  <div style={{ fontSize: "28px", color: "rgba(56, 189, 248, 0.5)", marginTop: "40px", fontWeight: 900 }}>
                    ←
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Operational Invariant Footer */}
        <div
          style={{
            marginTop: "6px",
            backgroundColor: "rgba(16, 185, 129, 0.12)",
            border: "1.5px solid rgba(16, 185, 129, 0.35)",
            padding: "8px 28px",
            borderRadius: "999px",
            color: "#34d399",
            fontSize: "18px",
            fontWeight: 700,
          }}
        >
          {visual_data?.status || "FIFO Contract: First-In, First-Out • O(1) Enqueue (Rear) & O(1) Dequeue (Front)"}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 2. TREE & HIERARCHY VISUALIZER (For Trees, Taxonomies, Decision Trees)
// =========================================================================
export interface TreeVisualProps {
  visual_data?: {
    title?: string;
    root_label?: string;
    left_label?: string;
    right_label?: string;
    left_leaf_1?: string;
    left_leaf_2?: string;
    right_leaf_1?: string;
    right_leaf_2?: string;
    status?: string;
  };
  text?: string;
}

export const TreeStructureVisual: React.FC<TreeVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

  const title = visual_data?.title || text || "Hierarchical Tree Structure";

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "30px" }}>{title}</h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(129, 140, 248, 0.3)",
          borderRadius: "24px",
          padding: "40px 60px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          position: "relative",
          width: "1060px",
          height: "500px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <svg width="960" height="420" viewBox="0 0 960 420" style={{ overflow: "visible" }}>
          {/* Branch Lines */}
          <line x1="480" y1="60" x2="240" y2="180" stroke="#818cf8" strokeWidth="4" opacity={progress} />
          <line x1="480" y1="60" x2="720" y2="180" stroke="#818cf8" strokeWidth="4" opacity={progress} />
          <line x1="240" y1="180" x2="120" y2="300" stroke="#64748b" strokeWidth="3" opacity={progress} />
          <line x1="240" y1="180" x2="360" y2="300" stroke="#34d399" strokeWidth="4" opacity={progress} />
          <line x1="720" y1="180" x2="600" y2="300" stroke="#64748b" strokeWidth="3" opacity={progress} />
          <line x1="720" y1="180" x2="840" y2="300" stroke="#64748b" strokeWidth="3" opacity={progress} />

          {/* Root Node */}
          <g transform={`translate(480, 60) scale(${progress})`}>
            <circle r="46" fill="#1e1b4b" stroke="#818cf8" strokeWidth="4" />
            <text textAnchor="middle" dy="8" fill="#ffffff" fontSize="22" fontWeight="700">
              {visual_data?.root_label || "Root: 50"}
            </text>
          </g>

          {/* Level 1 Nodes */}
          <g transform={`translate(240, 180) scale(${progress})`}>
            <circle r="42" fill="#1e293b" stroke="#38bdf8" strokeWidth="4" />
            <text textAnchor="middle" dy="8" fill="#38bdf8" fontSize="20" fontWeight="700">
              {visual_data?.left_label || "Left: 25"}
            </text>
          </g>

          <g transform={`translate(720, 180) scale(${progress})`}>
            <circle r="42" fill="#1e293b" stroke="#818cf8" strokeWidth="4" />
            <text textAnchor="middle" dy="8" fill="#818cf8" fontSize="20" fontWeight="700">
              {visual_data?.right_label || "Right: 75"}
            </text>
          </g>

          {/* Level 2 Leaves */}
          <g transform={`translate(120, 300) scale(${progress})`}>
            <rect x="-45" y="-25" width="90" height="50" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <text textAnchor="middle" dy="6" fill="#cbd5e1" fontSize="18" fontWeight="600">
              {visual_data?.left_leaf_1 || "12"}
            </text>
          </g>

          <g transform={`translate(360, 300) scale(${progress})`}>
            <rect x="-55" y="-28" width="110" height="56" rx="14" fill="#064e3b" stroke="#10b981" strokeWidth="3" />
            <text textAnchor="middle" dy="6" fill="#34d399" fontSize="20" fontWeight="800">
              {visual_data?.left_leaf_2 || "Target: 37"}
            </text>
          </g>

          <g transform={`translate(600, 300) scale(${progress})`}>
            <rect x="-45" y="-25" width="90" height="50" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <text textAnchor="middle" dy="6" fill="#cbd5e1" fontSize="18" fontWeight="600">
              {visual_data?.right_leaf_1 || "62"}
            </text>
          </g>

          <g transform={`translate(840, 300) scale(${progress})`}>
            <rect x="-45" y="-25" width="90" height="50" rx="12" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
            <text textAnchor="middle" dy="6" fill="#cbd5e1" fontSize="18" fontWeight="600">
              {visual_data?.right_leaf_2 || "90"}
            </text>
          </g>
        </svg>

        {/* Dynamic Branch Decision Badge */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            backgroundColor: "rgba(16, 185, 129, 0.15)",
            border: "1.5px solid #10b981",
            padding: "8px 24px",
            borderRadius: "999px",
            color: "#34d399",
            fontSize: "20px",
            fontWeight: 700,
          }}
        >
          {visual_data?.status || "Invariant: Left < Node < Right • Logarithmic O(log N) Traversal"}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 3. UNIVERSAL DYNAMIC SYSTEM PIPELINE VISUALIZER (ANY Multi-Stage Process)
// =========================================================================
export interface PipelineStage {
  label: string;
  subtitle?: string;
  badge?: string;
  status?: "completed" | "active" | "highlight" | "normal";
  icon?: string;
  details?: string;
}

export interface SystemPipelineProps {
  visual_data?: {
    title?: string;
    stages?: PipelineStage[];
    highlight_label?: string;
  };
  text?: string;
}

export const SystemPipelineVisual: React.FC<SystemPipelineProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const title = visual_data?.title || text || "End-to-End System Pipeline";

  const defaultStages: PipelineStage[] = [
    { label: "1. Ingestion", subtitle: "Raw Input Stream", badge: "Source", icon: "📥", status: "completed" },
    { label: "2. Processing", subtitle: "Transformation Engine", badge: "Engine", icon: "⚙️", status: "active" },
    { label: "3. Verification", subtitle: "Quality & Safety Check", badge: "Filter", icon: "🛡️", status: "normal" },
    { label: "4. Deployment", subtitle: "Delivered Output", badge: "Target", icon: "🚀", status: "highlight" },
  ];

  const stages = visual_data?.stages && visual_data.stages.length > 0 ? visual_data.stages : defaultStages;

  const stageCount = Math.max(stages.length, 1);
  const totalFrames = Math.max(1, durationInFrames);
  const stageFrames = totalFrames / stageCount;
  // Dynamic sequential transition across all stages paced to narration length
  const currentStageIndex = Math.min(stageCount - 1, Math.floor(frame / stageFrames));
  const stageProgress = ((frame % stageFrames) / stageFrames) || 0; // 0 to 1 within the current step
  const pulseAmount = Math.sin(stageProgress * Math.PI);

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "30px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "45px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          width: "100%",
          maxWidth: "1480px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          position: "relative",
        }}
      >
        {stages.map((stage, idx) => {
          const isCurrentActive = idx === currentStageIndex;
          const rawBadge = stage.badge?.trim();
          const stageBadge = rawBadge && !/^step\s*\d+$/i.test(rawBadge)
            ? rawBadge
            : `STEP ${idx + 1}`;

          const cardScale = isCurrentActive ? 1.03 + pulseAmount * 0.04 : 1.0;
          const cardBorder = isCurrentActive ? "#38bdf8" : "rgba(255, 255, 255, 0.12)";
          const cardBg = isCurrentActive ? "rgba(56, 189, 248, 0.2)" : "rgba(30, 41, 59, 0.7)";
          const cardShadow = isCurrentActive
            ? `0 0 ${25 + pulseAmount * 20}px rgba(56, 189, 248, 0.55)`
            : "none";

          return (
            <React.Fragment key={idx}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "26px 20px",
                  borderRadius: "20px",
                  backgroundColor: cardBg,
                  border: `2.5px solid ${cardBorder}`,
                  boxShadow: cardShadow,
                  transform: `scale(${cardScale}) translateY(${isCurrentActive ? -4 : 0}px)`,
                  transition: "all 0.2s ease",
                  flex: 1,
                  maxWidth: `${Math.floor(1200 / stages.length)}px`,
                  textAlign: "center",
                  position: "relative",
                }}
              >
                {/* Badge Tag */}
                <div
                  style={{
                    position: "absolute",
                    top: "-14px",
                    backgroundColor: isCurrentActive ? "#38bdf8" : "#475569",
                    color: isCurrentActive ? "#0f172a" : "#e2e8f0",
                    padding: "2px 14px",
                    borderRadius: "999px",
                    fontSize: "13px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    boxShadow: isCurrentActive ? "0 0 12px rgba(56, 189, 248, 0.6)" : "none",
                  }}
                >
                  {stageBadge}
                </div>

                <div style={{ fontSize: "44px", marginBottom: "12px" }}>
                  {stage.icon || "⚡"}
                </div>

                <div style={{ fontSize: "22px", fontWeight: 800, color: "#ffffff", marginBottom: "6px" }}>
                  {stage.label}
                </div>

                {stage.subtitle && (
                  <div style={{ fontSize: "16px", color: isCurrentActive ? "#38bdf8" : "#94a3b8", lineHeight: 1.3 }}>
                    {stage.subtitle}
                  </div>
                )}

                {stage.details && (
                  <div style={{ marginTop: "10px", fontSize: "14px", color: "#64748b", fontFamily: "monospace" }}>
                    {stage.details}
                  </div>
                )}
              </div>

              {/* Connecting Pulse Connector */}
              {idx < stages.length - 1 && (() => {
                const isConnectorActive = currentStageIndex === idx;
                const beadProgress = isConnectorActive ? stageProgress : 0;
                return (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "48px",
                      position: "relative",
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: "4px",
                        backgroundColor: isConnectorActive ? "rgba(56, 189, 248, 0.7)" : "rgba(56, 189, 248, 0.2)",
                        position: "relative",
                        borderRadius: "2px",
                        boxShadow: isConnectorActive ? "0 0 10px rgba(56, 189, 248, 0.6)" : "none",
                      }}
                    >
                      {/* Moving pulse bead */}
                      {isConnectorActive && (
                        <div
                          style={{
                            position: "absolute",
                            top: "-4px",
                            left: `${beadProgress * 100}%`,
                            width: "12px",
                            height: "12px",
                            borderRadius: "50%",
                            backgroundColor: "#38bdf8",
                            boxShadow: "0 0 12px #38bdf8",
                          }}
                        />
                      )}
                    </div>
                  </div>
                );
              })()}
            </React.Fragment>
          );
        })}
      </div>

      <div
        style={{
          marginTop: "24px",
          backgroundColor: "rgba(30, 41, 59, 0.7)",
          borderRadius: "14px",
          padding: "12px 32px",
          fontSize: "20px",
          color: "#94a3b8",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        ✦ {visual_data?.highlight_label || "Seamless data transformation flow with strict boundary invariants."}
      </div>
    </div>
  );
};

// =========================================================================
// 4. UNIVERSAL CONCEPT NETWORK / MIND MAP VISUALIZER (ANY Interconnected System)
// =========================================================================
export interface NetworkNode {
  id?: string;
  label: string;
  desc?: string;
  badge?: string;
  color?: string;
  icon?: string;
}

export interface ConceptNetworkProps {
  visual_data?: {
    title?: string;
    central_hub?: string;
    core_concept?: {
      label?: string;
      name?: string;
      tag?: string;
      icon?: string;
    };
    nodes?: NetworkNode[];
  };
  text?: string;
}

export const ConceptNetworkVisual: React.FC<ConceptNetworkProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const title = visual_data?.title || text || "Conceptual Knowledge Architecture";

  const coreLabel = visual_data?.core_concept?.label || visual_data?.core_concept?.name || visual_data?.central_hub || text || "Core Concept";
  const coreTag = visual_data?.core_concept?.tag || (visual_data?.central_hub ? "Central Graph Hub" : "Central Hub");
  const coreIcon = visual_data?.core_concept?.icon || (visual_data?.central_hub ? "🌐" : "💎");

  const defaultNodes: NetworkNode[] = [
    { label: "Principle A", desc: "Foundational Rule", badge: "Invariant", color: "#38bdf8", icon: "🧩" },
    { label: "Mechanics", desc: "Internal Operation", badge: "Engine", color: "#818cf8", icon: "⚙️" },
    { label: "Optimizations", desc: "Resource Scaling", badge: "Speed", color: "#10b981", icon: "⚡" },
    { label: "Real Application", desc: "Production Practice", badge: "Usage", color: "#f59e0b", icon: "🌐" },
  ];

  const rawNodes = visual_data?.nodes && visual_data.nodes.length > 0 ? visual_data.nodes : defaultNodes;
  const nodes = rawNodes.map((n: any, i: number) => ({
    label: n.label || n.title || n.name || `Node ${i + 1}`,
    desc: n.desc || n.description || n.role || "Interconnected architectural pillar.",
    badge: n.badge || n.tag || n.type || n.category || undefined,
    color: n.color || undefined,
    icon: n.icon || undefined,
  }));

  const totalFrames = Math.max(1, durationInFrames);
  const nodeDuration = totalFrames / Math.max(1, nodes.length);
  // Box glowing advances sequentially in sync with speech pacing: Box 1 -> Box 2 -> Box 3 -> Box 4
  const activeNodeIdx = Math.min(nodes.length - 1, Math.floor(frame / nodeDuration));
  const corePulse = Math.sin(frame * 0.1) * 3;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px" }}>{title}</h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(129, 140, 248, 0.3)",
          borderRadius: "24px",
          padding: "36px 40px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          width: "100%",
          maxWidth: "1440px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "28px",
        }}
      >
        {/* Central Core Concept Node */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
            backgroundColor: "rgba(30, 27, 75, 0.9)",
            border: "3px solid #818cf8",
            borderRadius: "20px",
            padding: "16px 36px",
            boxShadow: `0 0 40px rgba(129, 140, 248, 0.5)`,
            transform: `scale(${1 + corePulse * 0.01})`,
          }}
        >
          <span style={{ fontSize: "36px" }}>{coreIcon}</span>
          <div>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#ffffff" }}>{coreLabel}</div>
            {coreTag && <div style={{ fontSize: "15px", color: "#c7d2fe", fontWeight: 600 }}>{coreTag}</div>}
          </div>
        </div>

        {/* Radiating Satellite Nodes Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${Math.min(nodes.length, 4)}, 1fr)`,
            gap: "22px",
            width: "100%",
          }}
        >
          {nodes.map((node, idx) => {
            const isNodeActive = idx === activeNodeIdx;
            const nodeColor = node.color || ["#38bdf8", "#818cf8", "#10b981", "#f59e0b", "#ec4899"][idx % 5];
            return (
              <div
                key={idx}
                style={{
                  backgroundColor: isNodeActive ? "rgba(30, 41, 59, 0.95)" : "rgba(30, 41, 59, 0.75)",
                  border: `2px solid ${isNodeActive ? nodeColor : `${nodeColor}55`}`,
                  borderRadius: "18px",
                  padding: "24px 20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  boxShadow: isNodeActive ? `0 0 25px ${nodeColor}66` : `0 10px 25px rgba(0, 0, 0, 0.5)`,
                  transform: isNodeActive ? "scale(1.04) translateY(-3px)" : "scale(1)",
                  transition: "all 0.2s ease",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <span style={{ fontSize: "32px" }}>{node.icon || "✦"}</span>
                    {node.badge && (
                      <span
                        style={{
                          backgroundColor: `${nodeColor}22`,
                          border: `1px solid ${nodeColor}`,
                          color: nodeColor,
                          fontSize: "13px",
                          fontWeight: 700,
                          padding: "3px 10px",
                          borderRadius: "999px",
                        }}
                      >
                        {node.badge}
                      </span>
                    )}
                  </div>
                  <h3 style={{ fontSize: "22px", fontWeight: 700, color: "#f8fafc", marginBottom: "8px" }}>
                    {node.label}
                  </h3>
                  <p style={{ fontSize: "16px", color: "#cbd5e1", lineHeight: 1.4, margin: 0 }}>
                    {node.desc || "Interconnected architectural pillar."}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// =========================================================================
// 5. UNIVERSAL LAYER STACK VISUALIZER (OSI, Memory, Tech Stacks, Deep Learning)
// =========================================================================
export interface StackLayer {
  title: string;
  description?: string;
  tag?: string;
  status?: "highlight" | "normal" | "accent";
  metrics?: string;
}

export interface LayerStackProps {
  visual_data?: {
    title?: string;
    layers?: StackLayer[];
    direction_label?: string;
  };
  text?: string;
}

export const LayerStackVisual: React.FC<LayerStackProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const title = visual_data?.title || text || "Tiered Architectural Stack";

  const defaultLayers: StackLayer[] = [
    { title: "Application & Interface Tier", description: "User Interactions & API Endpoints", tag: "Layer 4", status: "normal" },
    { title: "Core Logic & Reasoning Engine", description: "Business Rules & Algorithmic State", tag: "Layer 3", status: "highlight" },
    { title: "Data Storage & Cache Layer", description: "Persistent Stores, Indexes & Relations", tag: "Layer 2", status: "normal" },
    { title: "Hardware & Compute Substrate", description: "CPU Registers, Memory & Network IO", tag: "Layer 1", status: "accent" },
  ];

  const layers = visual_data?.layers && visual_data.layers.length > 0 ? visual_data.layers : defaultLayers;

  const totalFrames = Math.max(1, durationInFrames);
  const layerDuration = totalFrames / Math.max(1, layers.length);
  // Layer highlight advances sequentially with narrator pacing
  const activeIndex = Math.min(layers.length - 1, Math.floor(frame / layerDuration));

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px" }}>{title}</h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "36px 48px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          width: "100%",
          maxWidth: "1350px",
          display: "flex",
          flexDirection: "column",
          gap: "14px",
        }}
      >
        {layers.map((layer: any, idx) => {
          const isCurrent = idx === activeIndex;
          const isHighlight = isCurrent;

          const layerTitle = layer.title || layer.name || layer.layer || layer.label || `Layer ${layers.length - idx}`;
          const layerDesc = layer.description || layer.desc || layer.task || layer.role || layer.details || layer.function || "";
          const layerTag = layer.tag || layer.level || (layers.length === 7 ? `L${7 - idx}` : `L${layers.length - idx}`);
          const pdu = layer.pdu || (layerTag === "L7" || layerTag === "L6" || layerTag === "L5" ? "Data" : layerTag === "L4" ? "Segments" : layerTag === "L3" ? "Packets" : layerTag === "L2" ? "Frames" : layerTag === "L1" ? "Bits" : null);

          let borderColor = "rgba(255, 255, 255, 0.12)";
          let bgColor = "rgba(30, 41, 59, 0.7)";
          if (isHighlight) {
            borderColor = "#38bdf8";
            bgColor = "rgba(56, 189, 248, 0.18)";
          } else if (layer.status === "top" || layer.tag?.toUpperCase() === "TOP") {
            borderColor = "#10b981";
            bgColor = "rgba(16, 185, 129, 0.16)";
          } else if (layer.status === "accent") {
            borderColor = "#818cf8";
            bgColor = "rgba(129, 140, 248, 0.15)";
          }

          const roleLabel = layer.role_label !== undefined ? layer.role_label : (pdu ? "Role & Task:" : "");

          return (
            <div
              key={idx}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: bgColor,
                border: `2.5px solid ${borderColor}`,
                borderRadius: "16px",
                padding: layers.length > 5 ? "14px 24px" : "18px 28px",
                boxShadow: isHighlight ? "0 0 30px rgba(56, 189, 248, 0.4)" : "none",
                transform: isHighlight ? "scale(1.02)" : "scale(1)",
                transition: "all 0.25s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
                <div
                  style={{
                    backgroundColor: isHighlight ? "#38bdf8" : layer.status === "top" || layer.tag?.toUpperCase() === "TOP" ? "#10b981" : "rgba(255, 255, 255, 0.1)",
                    color: isHighlight || layer.status === "top" || layer.tag?.toUpperCase() === "TOP" ? "#0f172a" : "#cbd5e1",
                    padding: "4px 12px",
                    borderRadius: "8px",
                    fontSize: "15px",
                    fontWeight: 800,
                  }}
                >
                  {layerTag}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                  <div style={{ fontSize: layers.length > 5 ? "20px" : "23px", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.3px", display: "flex", alignItems: "center", gap: "10px" }}>
                    <span>{layerTitle}</span>
                    {layer.pointer && (
                      <span style={{ fontSize: "12px", padding: "2px 8px", borderRadius: "6px", backgroundColor: "#f59e0b", color: "#0f172a", fontWeight: 900 }}>
                        {layer.pointer}
                      </span>
                    )}
                    {pdu && (
                      <span style={{ fontSize: "11px", padding: "2px 8px", borderRadius: "6px", backgroundColor: "rgba(56, 189, 248, 0.2)", color: "#7dd3fc", fontWeight: 700 }}>
                        PDU: {pdu}
                      </span>
                    )}
                  </div>
                  {layerDesc && (
                    <div style={{ fontSize: layers.length > 5 ? "15px" : "17px", color: isHighlight ? "#7dd3fc" : "#cbd5e1", lineHeight: 1.35 }}>
                      {roleLabel ? <span style={{ color: "#38bdf8", fontWeight: 700, marginRight: "6px" }}>{roleLabel}</span> : null}
                      {layerDesc}
                    </div>
                  )}
                </div>
              </div>

              {(layer.metrics || layer.protocol) && (
                <div style={{ fontSize: "14px", color: "#34d399", fontFamily: "monospace", fontWeight: 700, backgroundColor: "rgba(16, 185, 129, 0.12)", padding: "4px 12px", borderRadius: "8px" }}>
                  {layer.metrics || layer.protocol}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "20px", fontSize: "18px", color: "#64748b" }}>
        ↕ {visual_data?.direction_label || "Bidirectional Communication: Abstraction boundary between higher & lower tiers"}
      </div>
    </div>
  );
};

// =========================================================================
// 6. UNIVERSAL CYCLE LOOP VISUALIZER (Event Loop, CPU Cycle, Life Cycles)
// =========================================================================
export interface CycleStage {
  title: string;
  desc?: string;
  icon?: string;
}

export interface CycleLoopProps {
  visual_data?: {
    title?: string;
    stages?: CycleStage[];
    center_label?: string;
  };
  text?: string;
}

export const CycleLoopVisual: React.FC<CycleLoopProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const title = visual_data?.title || text || "Continuous Execution Cycle";

  const defaultStages: CycleStage[] = [
    { title: "Fetch / Input", desc: "Retrieve next instruction or token", icon: "📥" },
    { title: "Evaluate / Decode", desc: "Parse syntactic structure and intent", icon: "🧠" },
    { title: "Execute Action", desc: "Perform operation on environment", icon: "⚡" },
    { title: "Store / Feedback", desc: "Record state transition & loop", icon: "💾" },
  ];

  const stages = visual_data?.stages && visual_data.stages.length > 0 ? visual_data.stages : defaultStages;

  const totalFrames = Math.max(1, durationInFrames);
  const stageDuration = totalFrames / Math.max(1, stages.length);
  // Active stage rotates sequentially with narration pacing
  const activeIndex = Math.min(stages.length - 1, Math.floor(frame / stageDuration));

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "30px" }}>{title}</h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "50px 60px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          width: "100%",
          maxWidth: "1350px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {stages.map((stage, idx) => {
          const isActive = idx === activeIndex;
          return (
            <React.Fragment key={idx}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  padding: "26px 20px",
                  borderRadius: "20px",
                  backgroundColor: isActive ? "rgba(56, 189, 248, 0.2)" : "rgba(30, 41, 59, 0.7)",
                  border: `3px solid ${isActive ? "#38bdf8" : "rgba(255, 255, 255, 0.1)"}`,
                  boxShadow: isActive ? `0 0 35px rgba(56, 189, 248, 0.5)` : "none",
                  transform: isActive ? "scale(1.08)" : "scale(1)",
                  transition: "all 0.25s ease",
                  width: `${Math.floor(1000 / stages.length)}px`,
                  textAlign: "center",
                }}
              >
                <div style={{ fontSize: "44px", marginBottom: "12px" }}>{stage.icon || "🔄"}</div>
                <div style={{ fontSize: "20px", fontWeight: 800, color: isActive ? "#ffffff" : "#cbd5e1" }}>
                  {stage.title}
                </div>
                {stage.desc && (
                  <div style={{ fontSize: "14px", color: isActive ? "#38bdf8" : "#94a3b8", marginTop: "6px" }}>
                    {stage.desc}
                  </div>
                )}
              </div>

              {idx < stages.length - 1 && (
                <div style={{ fontSize: "34px", color: isActive ? "#38bdf8" : "#475569" }}>➔</div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      <div
        style={{
          marginTop: "24px",
          backgroundColor: "rgba(30, 41, 59, 0.7)",
          borderRadius: "14px",
          padding: "12px 30px",
          fontSize: "20px",
          color: "#94a3b8",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        🔄 {visual_data?.center_label || "Continuous invariant loop: Output of each phase forms the precondition for the next."}
      </div>
    </div>
  );
};

// =========================================================================
// 7. UNIVERSAL COMPARISON MATRIX (Trade-Offs, SQL vs NoSQL, Paradigms)
// =========================================================================
export interface ComparisonRow {
  feature: string;
  left_val: string;
  right_val: string;
  winner?: "left" | "right" | "tie";
}

export interface ComparisonMatrixProps {
  visual_data?: {
    title?: string;
    left_title?: string;
    right_title?: string;
    rows?: ComparisonRow[];
  };
  text?: string;
}

export const ComparisonMatrixVisual: React.FC<ComparisonMatrixProps> = ({ visual_data, text }) => {
  const title = visual_data?.title || text || "Comparative Architectural Trade-Offs";
  const titleLower = `${title} ${text || ""}`.toLowerCase();

  const isNetwork = ["tcp", "ip", "osi", "layer", "protocol", "network", "packet", "segment", "window", "flow", "header"].some(k => titleLower.includes(k));
  const isAlgo = ["tree", "array", "search", "sort", "recursion", "graph", "binary"].some(k => titleLower.includes(k));

  let defaultRows: ComparisonRow[];
  let defaultLeftTitle = "Traditional / Naive";
  let defaultRightTitle = "Optimized Architecture";

  if (isNetwork) {
    defaultLeftTitle = "Stop-and-Wait / Unchecked";
    defaultRightTitle = "Pipelined Sliding Window";
    defaultRows = [
      { feature: "Transmission Mode", left_val: "Stop-and-Wait (1 Pkt / RTT)", right_val: "Continuous Pipelining (rwnd)", winner: "right" },
      { feature: "Header Protocol State", left_val: "Unframed Monolithic Bytes", right_val: "Deterministic Seq & ACK Numbers", winner: "right" },
      { feature: "Buffer Safety", left_val: "Kernel Buffer Exhaustion", right_val: "Dynamic Advertised Window (rwnd)", winner: "right" },
      { feature: "Loss Recovery", left_val: "RTO Timeout Idle Stalls", right_val: "Fast Retransmit & 3x Dup ACKs", winner: "right" },
    ];
  } else if (isAlgo) {
    defaultLeftTitle = "Naive Linear Scan";
    defaultRightTitle = "Logarithmic Structure";
    defaultRows = [
      { feature: "Time Complexity", left_val: "O(N) Linear Time", right_val: "O(log N) Logarithmic", winner: "right" },
      { feature: "Memory Overhead", left_val: "O(1) In-Place", right_val: "O(log N) Auxiliary Stack", winner: "left" },
      { feature: "Implementation", left_val: "Simple Linear Traversal", right_val: "Balanced Tree Invariant", winner: "tie" },
      { feature: "Large N Scaling", left_val: "Bottlenecks on Big Data", right_val: "High-Throughput Sub-Millisecond", winner: "right" },
    ];
  } else {
    defaultLeftTitle = "Tightly Coupled Monolith";
    defaultRightTitle = "Modular Decoupled Tiers";
    defaultRows = [
      { feature: "Modularity & Scope", left_val: "Monolithic Coupling", right_val: "Strict Layer Abstraction", winner: "right" },
      { feature: "Fault Tolerance", left_val: "Cascading Component Failure", right_val: "Isolated Tier Resilience", winner: "right" },
      { feature: "State Invariants", left_val: "Leaking Global Side Effects", right_val: "Deterministic State Machine", winner: "right" },
      { feature: "System Scalability", left_val: "Single Node Lock Contention", right_val: "Horizontal Independent Scale", winner: "right" },
    ];
  }

  const leftTitle = visual_data?.left_title || (visual_data as any)?.leftHeader || defaultLeftTitle;
  const rightTitle = visual_data?.right_title || (visual_data as any)?.rightHeader || defaultRightTitle;
  const rawRows = visual_data?.rows && visual_data.rows.length > 0 ? visual_data.rows : defaultRows;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "44px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px" }}>{title}</h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.85)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "36px 44px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          width: "100%",
          maxWidth: "1350px",
        }}
      >
        {/* Table Header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.2fr 1.5fr 1.5fr",
            padding: "16px 24px",
            borderBottom: "2px solid rgba(255, 255, 255, 0.12)",
            fontSize: "22px",
            fontWeight: 800,
          }}
        >
          <div style={{ color: "#94a3b8" }}>Evaluated Dimension</div>
          <div style={{ color: "#38bdf8", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#38bdf8" }} />
            {leftTitle}
          </div>
          <div style={{ color: "#a78bfa", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ display: "inline-block", width: "10px", height: "10px", borderRadius: "50%", backgroundColor: "#a78bfa" }} />
            {rightTitle}
          </div>
        </div>

        {/* Rows */}
        {rawRows.map((row: any, idx) => {
          const fallback = defaultRows[idx % defaultRows.length];
          const featureName = row.feature || row.dimension || row.aspect || row.name || fallback.feature;
          const leftText = row.left_val || row.left || row.left_value || row.traditional || row.naive || fallback.left_val;
          const rightText = row.right_val || row.right || row.right_value || row.optimized || row.modern || fallback.right_val;
          const winner = row.winner;

          let leftColor = "#e2e8f0";
          let rightColor = "#e2e8f0";
          if (winner === "left") {
            leftColor = "#34d399";
          } else if (winner === "right") {
            rightColor = "#34d399";
          }

          return (
            <div
              key={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1.5fr 1.5fr",
                padding: "18px 24px",
                borderBottom: idx < rawRows.length - 1 ? "1px solid rgba(255, 255, 255, 0.06)" : "none",
                backgroundColor: idx % 2 === 0 ? "rgba(30, 41, 59, 0.45)" : "transparent",
                borderRadius: "10px",
                alignItems: "center",
                fontSize: "20px",
              }}
            >
              <div style={{ fontWeight: 700, color: "#f8fafc" }}>{featureName}</div>
              <div style={{ color: leftColor, fontWeight: winner === "left" ? 700 : 400, lineHeight: 1.4 }}>
                {leftText}
              </div>
              <div style={{ color: rightColor, fontWeight: winner === "right" ? 700 : 400, lineHeight: 1.4 }}>
                {rightText}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// =========================================================================
// 8. PRESERVED LEGACY PRESETS (Backward Compatibility)
// =========================================================================
export interface GenAIVisualProps {
  visual_data?: Record<string, unknown>;
  text?: string;
}

export const GenAITransformerVisual: React.FC<GenAIVisualProps> = ({ visual_data, text }) => {
  return (
    <SystemPipelineVisual
      visual_data={{
        title: (visual_data?.title as string) || text || "Transformer Attention & Next-Token Generation",
        stages: [
          { label: "1. Prompt Input", subtitle: "Text Tokens", badge: "Tokens", icon: "🔤", status: "completed" },
          { label: "2. Vector Embeddings", subtitle: "High-Dim Latent Space", badge: "Vectors", icon: "📐", status: "completed" },
          { label: "3. Multi-Head Attention", subtitle: "Context Correlation", badge: "Attention", icon: "🧠", status: "active" },
          { label: "4. Softmax Projection", subtitle: "Token Probabilities", badge: "Output", icon: "🎯", status: "highlight" },
        ],
        highlight_label: "Transformer self-attention calculates deep token relationships across entire sequences.",
      }}
    />
  );
};

export interface AgenticLoopVisualProps {
  visual_data?: Record<string, unknown>;
  text?: string;
}

export const AgenticLoopVisual: React.FC<AgenticLoopVisualProps> = ({ visual_data, text }) => {
  return (
    <CycleLoopVisual
      visual_data={{
        title: (visual_data?.title as string) || text || "Agentic AI: Autonomous Reasoning Loop",
        stages: [
          { title: "1. Goal Input", desc: "User prompt & constraints", icon: "🎯" },
          { title: "2. Reasoning & Plan", desc: "Chain-of-thought breakdown", icon: "🧠" },
          { title: "3. Tool Execution", desc: "APIs, search, and code run", icon: "🛠️" },
          { title: "4. Reflect & Verify", desc: "State check & completion gate", icon: "🔍" },
        ],
        center_label: "ReAct Loop: Agent repeatedly acts, observes feedback, and self-refines until objective is satisfied.",
      }}
    />
  );
};


// =========================================================================
// 11. LINKED LIST NODE & POINTER VISUAL (For Singly/Doubly/Circular Lists)
// =========================================================================
export interface LinkedListVisualProps {
  visual_data?: {
    title?: string;
    list_type?: "singly" | "doubly" | "circular";
    nodes?: Array<{
      value: string | number;
      address?: string;
      next_address?: string;
      prev_address?: string;
      status?: "normal" | "active" | "target" | "head" | "tail";
    }>;
    pointers?: Array<{ label: string; index: number; color?: string }>;
    explanation?: string;
  };
  text?: string;
}

export const LinkedListVisual: React.FC<LinkedListVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const pulse = Math.sin(frame * 0.15) * 4;

  const title = visual_data?.title || text || "Linked List: Dynamic Heap Pointer Chain";
  const isDoubly = visual_data?.list_type === "doubly";
  const nodes = visual_data?.nodes || [
    { value: 10, address: "0x10A0", next_address: "0x10B4", status: "head" },
    { value: 20, address: "0x10B4", next_address: "0x10C8", status: "active" },
    { value: 30, address: "0x10C8", next_address: "0x10E0", status: "normal" },
    { value: 40, address: "0x10E0", next_address: "NULL", status: "tail" },
  ];

  const pointers = visual_data?.pointers || [
    { label: "HEAD", index: 0, color: "#38bdf8" },
    { label: "CURR", index: 1, color: "#f59e0b" },
    { label: "TAIL", index: 3, color: "#ec4899" },
  ];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "25px" }}>
        <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", letterSpacing: "-0.5px", margin: 0 }}>
          {title}
        </h2>
        <span
          style={{
            backgroundColor: "rgba(56, 189, 248, 0.15)",
            border: "1px solid rgba(56, 189, 248, 0.35)",
            color: "#38bdf8",
            padding: "4px 14px",
            borderRadius: "999px",
            fontSize: "14px",
            fontWeight: 700,
            textTransform: "uppercase",
          }}
        >
          {isDoubly ? "Doubly Linked List" : "Singly Linked List"}
        </span>
      </div>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "40px 45px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "26px",
          width: "100%",
          maxWidth: "1520px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flexWrap: "nowrap", gap: "8px" }}>
          {nodes.map((node, idx) => {
            const isHead = idx === 0 || node.status === "head";
            const isActive = node.status === "active";
            const isTarget = node.status === "target";

            let borderColor = "rgba(255, 255, 255, 0.15)";
            let dataBg = "rgba(30, 41, 59, 0.9)";
            let ptrBg = "rgba(15, 23, 42, 0.8)";
            let textColor = "#f8fafc";

            if (isTarget) {
              borderColor = "#10b981";
              dataBg = "rgba(16, 185, 129, 0.25)";
              textColor = "#34d399";
            } else if (isActive) {
              borderColor = "#f59e0b";
              dataBg = "rgba(245, 158, 11, 0.2)";
              textColor = "#fbbf24";
            } else if (isHead) {
              borderColor = "#38bdf8";
              dataBg = "rgba(56, 189, 248, 0.18)";
              textColor = "#38bdf8";
            }

            return (
              <React.Fragment key={idx}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", minWidth: "150px" }}>
                  <div style={{ height: "38px", display: "flex", gap: "6px", alignItems: "center" }}>
                    {pointers
                      .filter((p) => p.index === idx)
                      .map((p, pIdx) => (
                        <div
                          key={pIdx}
                          style={{
                            backgroundColor: p.color || "#38bdf8",
                            color: "#0f172a",
                            padding: "3px 10px",
                            borderRadius: "8px",
                            fontSize: "13px",
                            fontWeight: 800,
                            transform: `translateY(${pulse}px)`,
                            boxShadow: `0 4px 12px ${p.color || "#38bdf8"}66`,
                          }}
                        >
                          {p.label} ↓
                        </div>
                      ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      borderRadius: "16px",
                      overflow: "hidden",
                      border: `2px solid ${borderColor}`,
                      boxShadow: isActive ? "0 0 25px rgba(245, 158, 11, 0.35)" : isTarget ? "0 0 25px rgba(16, 185, 129, 0.4)" : "none",
                      transform: `scale(${progress})`,
                      transition: "all 0.2s ease",
                    }}
                  >
                    <div
                      style={{
                        padding: "16px 20px",
                        backgroundColor: dataBg,
                        borderRight: `2px solid ${borderColor}`,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        minWidth: "70px",
                      }}
                    >
                      <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>Data</span>
                      <span style={{ fontSize: "30px", fontWeight: 800, color: textColor, marginTop: "2px" }}>{node.value}</span>
                    </div>

                    <div
                      style={{
                        padding: "16px 16px",
                        backgroundColor: ptrBg,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        minWidth: "60px",
                      }}
                    >
                      <span style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>Next •</span>
                      <span style={{ fontSize: "12px", color: "#38bdf8", fontFamily: "monospace", marginTop: "4px" }}>
                        {node.next_address || `ptr_${idx + 1}`}
                      </span>
                    </div>
                  </div>

                  <div style={{ marginTop: "10px", fontSize: "12px", color: "#64748b", fontFamily: "monospace" }}>
                    Node@{node.address || `0x10${idx * 16}`}
                  </div>
                </div>

                {idx < nodes.length - 1 ? (
                  <div style={{ display: "flex", alignItems: "center", padding: "0 4px", transform: `translateY(14px)` }}>
                    <div
                      style={{
                        fontSize: "26px",
                        color: "#38bdf8",
                        fontWeight: 900,
                        textShadow: "0 0 12px rgba(56, 189, 248, 0.6)",
                      }}
                    >
                      {isDoubly ? "⇄" : "➔"}
                    </div>
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", padding: "0 6px", transform: `translateY(14px)` }}>
                    <div style={{ fontSize: "22px", color: "#ef4444", fontWeight: 900, marginRight: "6px" }}>➔</div>
                    <div
                      style={{
                        backgroundColor: "rgba(239, 68, 68, 0.15)",
                        border: "1.5px solid rgba(239, 68, 68, 0.4)",
                        borderRadius: "10px",
                        padding: "8px 16px",
                        color: "#f87171",
                        fontWeight: 800,
                        fontSize: "16px",
                        fontFamily: "monospace",
                        boxShadow: "0 0 15px rgba(239, 68, 68, 0.2)",
                      }}
                    >
                      NULL
                    </div>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            backgroundColor: "rgba(10, 15, 30, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "12px 24px",
            fontSize: "15px",
            color: "#94a3b8",
          }}
        >
          <div>
            <strong style={{ color: "#38bdf8" }}>Head Insert:</strong> <span style={{ color: "#34d399", fontWeight: 700 }}>O(1)</span> (Rewire Head.next)
          </div>
          <div>
            <strong style={{ color: "#38bdf8" }}>Random Access:</strong> <span style={{ color: "#f87171", fontWeight: 700 }}>O(N)</span> (Sequential Pointer Chasing)
          </div>
          <div>
            <strong style={{ color: "#38bdf8" }}>Middle Deletion:</strong> <span style={{ color: "#fbbf24", fontWeight: 700 }}>O(1)</span> (Given Node Reference)
          </div>
          <div>
            <strong style={{ color: "#38bdf8" }}>Memory Allocation:</strong> <span style={{ color: "#c084fc", fontWeight: 700 }}>Dynamic Heap</span> (Disjoint nodes)
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 12. STRING MEMORY & SLIDING WINDOW VISUAL (For Strings & Text Algorithms)
// =========================================================================
export interface StringVisualProps {
  visual_data?: {
    title?: string;
    characters?: Array<{
      char: string;
      index: number;
      ascii?: number | string;
      status?: "normal" | "active" | "window" | "matched" | "mismatch";
    }>;
    pointers?: Array<{ label: string; index: number; color?: string }>;
    window_range?: [number, number];
    pattern?: string;
    explanation?: string;
  };
  text?: string;
}

export const StringVisual: React.FC<StringVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const pulse = Math.sin(frame * 0.15) * 4;

  const title = visual_data?.title || text || "String Memory Ribbon & Sliding Window";
  const defaultChars = [
    { char: "A", index: 0, ascii: "0x41", status: "normal" as const },
    { char: "B", index: 1, ascii: "0x42", status: "window" as const },
    { char: "C", index: 2, ascii: "0x43", status: "window" as const },
    { char: "D", index: 3, ascii: "0x44", status: "active" as const },
    { char: "B", index: 4, ascii: "0x42", status: "normal" as const },
    { char: "A", index: 5, ascii: "0x41", status: "normal" as const },
    { char: "\0", index: 6, ascii: "0x00", status: "normal" as const },
  ];
  const characters = visual_data?.characters || defaultChars;
  const pointers = visual_data?.pointers || [
    { label: "Left (L)", index: 1, color: "#38bdf8" },
    { label: "Right (R)", index: 3, color: "#f59e0b" },
  ];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "42px", fontWeight: 800, color: "#38bdf8", marginBottom: "30px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.88)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "45px 55px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "28px",
          width: "100%",
          maxWidth: "1520px",
        }}
      >
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {characters.map((c, idx) => {
            const isWindow = c.status === "window";
            const isActive = c.status === "active";
            const isMatched = c.status === "matched";
            const isNull = c.char === "\0" || c.char === " ";

            let borderColor = "rgba(255, 255, 255, 0.15)";
            let bgColor = "rgba(30, 41, 59, 0.8)";
            let textColor = "#f8fafc";

            if (isMatched) {
              borderColor = "#10b981";
              bgColor = "rgba(16, 185, 129, 0.25)";
              textColor = "#34d399";
            } else if (isActive) {
              borderColor = "#f59e0b";
              bgColor = "rgba(245, 158, 11, 0.25)";
              textColor = "#fbbf24";
            } else if (isWindow) {
              borderColor = "#38bdf8";
              bgColor = "rgba(56, 189, 248, 0.18)";
              textColor = "#38bdf8";
            } else if (isNull) {
              borderColor = "rgba(148, 163, 184, 0.2)";
              bgColor = "rgba(15, 23, 42, 0.6)";
              textColor = "#64748b";
            }

            return (
              <div key={idx} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "115px" }}>
                {/* Window Pointer indicator */}
                <div style={{ height: "42px", display: "flex", gap: "6px", alignItems: "center" }}>
                  {pointers
                    .filter((p) => p.index === c.index)
                    .map((p, pIdx) => (
                      <div
                        key={pIdx}
                        style={{
                          backgroundColor: p.color || "#38bdf8",
                          color: "#0f172a",
                          padding: "3px 10px",
                          borderRadius: "8px",
                          fontSize: "14px",
                          fontWeight: 800,
                          transform: `translateY(${pulse}px)`,
                          boxShadow: `0 4px 12px ${p.color || "#38bdf8"}66`,
                        }}
                      >
                        {p.label} ↓
                      </div>
                    ))}
                </div>

                {/* Character Cell Box */}
                <div
                  style={{
                    width: "100%",
                    height: "105px",
                    backgroundColor: bgColor,
                    border: `3px solid ${borderColor}`,
                    borderRadius: "16px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: isActive ? "0 0 25px rgba(245, 158, 11, 0.35)" : isWindow ? "0 0 20px rgba(56, 189, 248, 0.25)" : "none",
                    transform: `scale(${progress})`,
                    transition: "all 0.2s ease",
                  }}
                >
                  <span style={{ fontSize: "40px", fontWeight: 900, color: textColor, fontFamily: "monospace" }}>
                    {c.char}
                  </span>
                </div>

                {/* Index & ASCII Code */}
                <div style={{ marginTop: "12px", textAlign: "center" }}>
                  <div style={{ fontSize: "15px", color: "#38bdf8", fontWeight: 700 }}>
                    Idx [{c.index}]
                  </div>
                  <div style={{ fontSize: "12px", color: "#64748b", fontFamily: "monospace", marginTop: "2px" }}>
                    {c.ascii || `ASCII`}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Algorithm Info Ribbon */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            backgroundColor: "rgba(10, 15, 30, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "12px 24px",
            fontSize: "15px",
            color: "#94a3b8",
          }}
        >
          <div>
            <strong style={{ color: "#38bdf8" }}>Character Array:</strong> Contiguous byte buffers in RAM
          </div>
          <div>
            <strong style={{ color: "#38bdf8" }}>Sliding Window:</strong> <span style={{ color: "#34d399", fontWeight: 700 }}>O(N)</span> Two-Pointers (L, R)
          </div>
          <div>
            <strong style={{ color: "#38bdf8" }}>Immutability:</strong> String copy vs in-place mutation semantics
          </div>
          <div>
            <strong style={{ color: "#38bdf8" }}>Null Terminator:</strong> Byte <code style={{ color: "#f87171" }}>0x00</code> marks string boundary
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 13. TCP 3-WAY HANDSHAKE & TEARDOWN (Computer Networks)
// =========================================================================
export interface TCPHandshakeVisualProps {
  visual_data?: {
    title?: string;
    protocol?: string;
    steps?: Array<{
      step_num: number;
      sender: "Client" | "Server";
      receiver: "Client" | "Server";
      flags: string;
      seq_num: string | number;
      ack_num?: string | number;
      client_state: string;
      server_state: string;
      desc: string;
    }>;
  };
  text?: string;
}

export const TCPHandshakeVisual: React.FC<TCPHandshakeVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const title = visual_data?.title || text || "TCP 3-Way Handshake: Reliable Connection Setup";

  const defaultSteps = [
    {
      step_num: 1,
      sender: "Client" as const,
      receiver: "Server" as const,
      flags: "SYN",
      seq_num: 100,
      client_state: "SYN_SENT",
      server_state: "LISTEN",
      desc: "Client synchronizes sequence number Seq = 100",
    },
    {
      step_num: 2,
      sender: "Server" as const,
      receiver: "Client" as const,
      flags: "SYN + ACK",
      seq_num: 300,
      ack_num: 101,
      client_state: "SYN_SENT",
      server_state: "SYN_RCVD",
      desc: "Server acknowledges Seq+1 (101) & sends Server Seq = 300",
    },
    {
      step_num: 3,
      sender: "Client" as const,
      receiver: "Server" as const,
      flags: "ACK",
      seq_num: 101,
      ack_num: 301,
      client_state: "ESTABLISHED",
      server_state: "ESTABLISHED",
      desc: "Client acknowledges Server Seq+1 (301) — Channel ESTABLISHED",
    },
  ];

  const steps = visual_data?.steps || defaultSteps;
  const activeStepIdx = Math.min(steps.length - 1, Math.floor(frame / 35));

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px", letterSpacing: "-0.5px" }}>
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
          maxWidth: "1520px",
        }}
      >
        {/* Host Headers: CLIENT vs SERVER */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "0 60px" }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#38bdf8" }}>💻 CLIENT (Initiator)</div>
            <div style={{ fontSize: "14px", color: "#94a3b8", fontFamily: "monospace" }}>IP: 192.168.1.10 : 54321</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "13px", color: "#64748b", textTransform: "uppercase", letterSpacing: "1px" }}>Network Transit RTT</span>
          </div>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#34d399" }}>🖥️ SERVER (Listener)</div>
            <div style={{ fontSize: "14px", color: "#94a3b8", fontFamily: "monospace" }}>IP: 93.184.216.34 : 443</div>
          </div>
        </div>

        {/* Transmission Sequences */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", padding: "10px 40px" }}>
          {steps.map((st, sIdx) => {
            const isClientSender = st.sender === "Client";
            const isCurrent = sIdx === activeStepIdx;
            const isPassed = sIdx <= activeStepIdx;

            return (
              <div
                key={sIdx}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  backgroundColor: isCurrent ? "rgba(56, 189, 248, 0.12)" : "rgba(30, 41, 59, 0.4)",
                  border: isCurrent ? "1.5px solid #38bdf8" : "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "16px",
                  padding: "16px 24px",
                  opacity: isPassed ? 1 : 0.4,
                  transition: "all 0.3s ease",
                }}
              >
                {/* Client State Badge */}
                <div style={{ width: "160px" }}>
                  <span
                    style={{
                      backgroundColor: st.client_state === "ESTABLISHED" ? "rgba(16, 185, 129, 0.2)" : "rgba(56, 189, 248, 0.2)",
                      color: st.client_state === "ESTABLISHED" ? "#34d399" : "#38bdf8",
                      border: `1px solid ${st.client_state === "ESTABLISHED" ? "#10b981" : "#38bdf8"}`,
                      padding: "4px 10px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: 800,
                      fontFamily: "monospace",
                    }}
                  >
                    {st.client_state}
                  </span>
                </div>

                {/* Packet Flying Vector */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", padding: "0 30px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "4px" }}>
                    <span style={{ backgroundColor: "#f59e0b", color: "#0f172a", padding: "2px 10px", borderRadius: "6px", fontWeight: 800, fontSize: "14px" }}>
                      {st.flags}
                    </span>
                    <span style={{ fontSize: "14px", color: "#f8fafc", fontFamily: "monospace" }}>
                      Seq={st.seq_num} {st.ack_num !== undefined ? `| Ack=${st.ack_num}` : ""}
                    </span>
                  </div>

                  <div style={{ width: "100%", display: "flex", alignItems: "center", position: "relative" }}>
                    <div style={{ height: "3px", width: "100%", backgroundColor: isCurrent ? "#38bdf8" : "rgba(255, 255, 255, 0.2)" }} />
                    <span
                      style={{
                        position: "absolute",
                        right: isClientSender ? "0px" : undefined,
                        left: !isClientSender ? "0px" : undefined,
                        color: isCurrent ? "#38bdf8" : "#94a3b8",
                        fontSize: "20px",
                        fontWeight: 900,
                        transform: !isClientSender ? "rotate(180deg)" : "none",
                      }}
                    >
                      ➤
                    </span>
                  </div>

                  <span style={{ fontSize: "12px", color: "#94a3b8", marginTop: "4px" }}>{st.desc}</span>
                </div>

                {/* Server State Badge */}
                <div style={{ width: "160px", textAlign: "right" }}>
                  <span
                    style={{
                      backgroundColor: st.server_state === "ESTABLISHED" ? "rgba(16, 185, 129, 0.2)" : "rgba(52, 211, 153, 0.2)",
                      color: st.server_state === "ESTABLISHED" ? "#34d399" : "#6ee7b7",
                      border: `1px solid ${st.server_state === "ESTABLISHED" ? "#10b981" : "#34d399"}`,
                      padding: "4px 10px",
                      borderRadius: "8px",
                      fontSize: "13px",
                      fontWeight: 800,
                      fontFamily: "monospace",
                    }}
                  >
                    {st.server_state}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Handshake Security Note */}
        <div
          style={{
            backgroundColor: "rgba(10, 15, 30, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "12px 24px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
            color: "#94a3b8",
          }}
        >
          <div>🛡️ <strong>SYN Flood Protection:</strong> SYN Cookies prevent backlog queue exhaustion.</div>
          <div>⏱️ <strong>TIME_WAIT Invariant:</strong> 2MSL (Maximum Segment Lifetime) ensures final ACK delivery.</div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 14. PACKET HEADER & PROTOCOL BITFIELDS (Computer Networks)
// =========================================================================
export interface PacketHeaderVisualProps {
  visual_data?: {
    title?: string;
    protocol?: string;
    fields?: Array<{
      name: string;
      bits: number;
      value: string | number;
      desc?: string;
      color?: string;
    }>;
  };
  text?: string;
}

export const PacketHeaderVisual: React.FC<PacketHeaderVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const title = visual_data?.title || text || "TCP Protocol Header: 20-Byte Bitfield Layout";

  const defaultFields = [
    { name: "Source Port (16 bits)", bits: 16, value: "54321", color: "#38bdf8" },
    { name: "Destination Port (16 bits)", bits: 16, value: "443 (HTTPS)", color: "#34d399" },
    { name: "Sequence Number (32 bits)", bits: 32, value: "0x3F82A109 (Seq = 1065484553)", color: "#818cf8" },
    { name: "Acknowledgment Number (32 bits)", bits: 32, value: "0x3F82A10A (Ack = 1065484554)", color: "#c084fc" },
    { name: "Data Offset (4b)", bits: 4, value: "5 (20B)", color: "#f59e0b" },
    { name: "Flags [URG, ACK, PSH, RST, SYN, FIN]", bits: 6, value: "ACK + PSH (0x18)", color: "#ef4444" },
    { name: "Window Size (16 bits)", bits: 16, value: "65,535 Bytes", color: "#38bdf8" },
    { name: "Checksum (16 bits)", bits: 16, value: "0x7A1F (Valid)", color: "#10b981" },
  ];

  const fields = visual_data?.fields || defaultFields;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px", letterSpacing: "-0.5px" }}>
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
          gap: "20px",
          width: "100%",
          maxWidth: "1520px",
        }}
      >
        {/* Bit Column Header Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", padding: "0 10px", fontSize: "12px", color: "#94a3b8", fontFamily: "monospace" }}>
          <span>Bit 0</span>
          <span>Bit 7</span>
          <span>Bit 15</span>
          <span>Bit 23</span>
          <span>Bit 31</span>
        </div>

        {/* Header Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "14px", transform: `scale(${progress})` }}>
          {fields.map((f, fIdx) => (
            <div
              key={fIdx}
              style={{
                backgroundColor: "rgba(30, 41, 59, 0.8)",
                border: `2px solid ${f.color || "#38bdf8"}55`,
                borderRadius: "14px",
                padding: "16px 20px",
                display: "flex",
                flexDirection: "column",
                gap: "4px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "13px", color: "#94a3b8", fontWeight: 700 }}>{f.name}</span>
                <span style={{ fontSize: "11px", backgroundColor: "rgba(255, 255, 255, 0.1)", padding: "2px 8px", borderRadius: "6px", color: "#cbd5e1" }}>
                  {f.bits}b
                </span>
              </div>
              <div style={{ fontSize: "20px", fontWeight: 800, color: f.color || "#38bdf8", fontFamily: "monospace" }}>
                {f.value}
              </div>
            </div>
          ))}
        </div>

        {/* Encapsulation Layers Bar */}
        <div
          style={{
            marginTop: "10px",
            backgroundColor: "rgba(10, 15, 30, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px",
            fontSize: "14px",
          }}
        >
          <span style={{ color: "#94a3b8" }}>Encapsulation Chain:</span>
          <span style={{ backgroundColor: "#3b82f6", color: "#fff", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>Ethernet Frame (14B)</span>
          <span style={{ color: "#64748b" }}>➔</span>
          <span style={{ backgroundColor: "#8b5cf6", color: "#fff", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>IPv4 Packet (20B)</span>
          <span style={{ color: "#64748b" }}>➔</span>
          <span style={{ backgroundColor: "#ec4899", color: "#fff", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>TCP Segment (20B)</span>
          <span style={{ color: "#64748b" }}>➔</span>
          <span style={{ backgroundColor: "#10b981", color: "#fff", padding: "4px 10px", borderRadius: "6px", fontWeight: 700 }}>HTTP/Payload Data</span>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 15. NETWORK TOPOLOGY & PACKET ROUTING (Computer Networks)
// =========================================================================
export interface NetworkTopologyVisualProps {
  visual_data?: {
    title?: string;
    nodes?: Array<{
      id: string;
      label: string;
      ip: string;
      role: string;
      icon?: string;
      status?: "active" | "normal" | "gateway";
    }>;
    packet_hop?: number;
  };
  text?: string;
}

export const NetworkTopologyVisual: React.FC<NetworkTopologyVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const pulse = Math.sin(frame * 0.15) * 4;
  const title = visual_data?.title || text || "End-to-End Packet Routing & Network Hops";

  const defaultNodes = [
    { id: "client", label: "Client Host", ip: "192.168.1.10", role: "Source Browser", icon: "💻", status: "active" as const },
    { id: "gateway", label: "Default Gateway", ip: "192.168.1.1", role: "Local Router (NAT)", icon: "📡", status: "gateway" as const },
    { id: "dns", label: "DNS Resolver", ip: "8.8.8.8", role: "Name Translation", icon: "🌐", status: "normal" as const },
    { id: "isp", label: "ISP Core Router", ip: "172.16.4.1", role: "BGP Autonomous Sys", icon: "⚡", status: "normal" as const },
    { id: "server", label: "Web Server", ip: "93.184.216.34", role: "Target Endpoint", icon: "🖥️", status: "active" as const },
  ];

  const nodes = visual_data?.nodes || defaultNodes;
  const activeHop = Math.min(nodes.length - 1, Math.floor(frame / 25));

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", color: "#f8fafc" }}>
      <h2 style={{ fontSize: "40px", fontWeight: 800, color: "#38bdf8", marginBottom: "25px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>

      <div
        style={{
          backgroundColor: "rgba(15, 23, 42, 0.9)",
          border: "2px solid rgba(56, 189, 248, 0.3)",
          borderRadius: "24px",
          padding: "45px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "28px",
          width: "100%",
          maxWidth: "1520px",
        }}
      >
        {/* Node Sequence Ribbon */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {nodes.map((node, nIdx) => {
            const isCurrent = nIdx === activeHop;
            const isPassed = nIdx <= activeHop;

            return (
              <React.Fragment key={node.id}>
                <div
                  style={{
                    backgroundColor: isCurrent ? "rgba(56, 189, 248, 0.2)" : "rgba(30, 41, 59, 0.8)",
                    border: `2.5px solid ${isCurrent ? "#38bdf8" : isPassed ? "#10b981" : "rgba(255, 255, 255, 0.15)"}`,
                    borderRadius: "18px",
                    padding: "20px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: "8px",
                    width: "210px",
                    boxShadow: isCurrent ? "0 0 30px rgba(56, 189, 248, 0.4)" : "none",
                    transform: isCurrent ? `translateY(${pulse}px)` : "none",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ fontSize: "38px" }}>{node.icon || "🌐"}</div>
                  <div style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc", textAlign: "center" }}>
                    {node.label}
                  </div>
                  <div style={{ fontSize: "13px", color: "#38bdf8", fontFamily: "monospace", fontWeight: 700 }}>
                    {node.ip}
                  </div>
                  <div style={{ fontSize: "12px", color: "#94a3b8", textAlign: "center" }}>
                    {node.role}
                  </div>
                </div>

                {nIdx < nodes.length - 1 && (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "0 8px" }}>
                    <span style={{ fontSize: "28px", color: nIdx < activeHop ? "#10b981" : "#38bdf8", fontWeight: 900 }}>
                      ➔
                    </span>
                    <span style={{ fontSize: "11px", color: "#64748b", fontFamily: "monospace" }}>Hop {nIdx + 1}</span>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Routing Summary Banner */}
        <div
          style={{
            backgroundColor: "rgba(10, 15, 30, 0.6)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px",
            padding: "14px 24px",
            display: "flex",
            justifyContent: "space-between",
            fontSize: "14px",
            color: "#94a3b8",
          }}
        >
          <div>🌐 <strong>Layer 3 Routing:</strong> Hop-by-hop Next-Hop IP lookup using CIDR Routing Tables.</div>
          <div>⚡ <strong>Layer 2 Forwarding:</strong> ARP (Address Resolution Protocol) maps Next-Hop IP to Destination MAC.</div>
          <div>🔒 <strong>Transport Port Multiplexing:</strong> Ephemeral client port 54321 maps to HTTPS port 443.</div>
        </div>
      </div>
    </div>
  );
};

// Re-export specialized ML and DBMS visuals
export * from "./MLVisuals";
export * from "./DBMSVisuals";
