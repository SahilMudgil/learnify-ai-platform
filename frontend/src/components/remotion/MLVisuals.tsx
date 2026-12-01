import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

// =========================================================================
// 1. LOGISTIC CLASSIFICATION & SIGMOID DECISION BOUNDARY VISUAL
// =========================================================================
export interface LogisticVisualProps {
  visual_data?: {
    title?: string;
    threshold?: number;
    points?: Array<{ z: number; prob: number; label: 0 | 1 }>;
    active_z?: number;
    equation?: string;
  };
  text?: string;
}

export const LogisticClassificationVisual: React.FC<LogisticVisualProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });
  const pulse = Math.sin(frame * 0.15) * 4;

  const title = visual_data?.title || text || "Logistic Regression: Sigmoid Hypothesis & Decision Boundary";
  const threshold = visual_data?.threshold ?? 0.5;

  // Real sample data points along sigmoid curve
  const defaultPoints = [
    { z: -4.2, prob: 0.01, label: 0 as const },
    { z: -3.1, prob: 0.04, label: 0 as const },
    { z: -2.0, prob: 0.12, label: 0 as const },
    { z: -1.2, prob: 0.23, label: 0 as const },
    { z: -0.6, prob: 0.35, label: 0 as const },
    { z: 0.4, prob: 0.60, label: 1 as const },
    { z: 1.1, prob: 0.75, label: 1 as const },
    { z: 2.2, prob: 0.90, label: 1 as const },
    { z: 3.5, prob: 0.97, label: 1 as const },
    { z: 4.6, prob: 0.99, label: 1 as const },
  ];

  const points = visual_data?.points || defaultPoints;

  // Active test point moving along sigmoid curve
  const activeZ = visual_data?.active_z ?? (Math.sin(frame * 0.04) * 3.5);
  const activeProb = 1 / (1 + Math.exp(-activeZ));
  const activePred = activeProb >= threshold ? 1 : 0;

  // Coordinate mapping helper: SVG canvas is 920 x 400
  // z maps from -5 to +5 (width: 80 to 840)
  // prob maps from 0 to 1 (height: 350 to 50)
  const mapZ = (z: number) => 460 + (z / 5) * 380;
  const mapProb = (p: number) => 350 - p * 300;

  // Generate smooth Sigmoid curve path
  const curvePoints: string[] = [];
  for (let step = -5.0; step <= 5.0; step += 0.2) {
    const p = 1 / (1 + Math.exp(-step));
    curvePoints.push(`${mapZ(step).toFixed(1)},${mapProb(p).toFixed(1)}`);
  }
  const sigmoidPath = `M ${curvePoints.join(" L ")}`;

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
        {/* SVG Plot Container */}
        <div style={{ position: "relative", width: "100%", height: "420px", display: "flex", justifyContent: "center" }}>
          <svg width="940" height="420" viewBox="0 0 940 420" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="sigmoidGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="50%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>

            {/* Grid & Axis Lines */}
            <line x1="80" y1="350" x2="860" y2="350" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <line x1="80" y1="50" x2="860" y2="50" stroke="rgba(255,255,255,0.1)" strokeDasharray="6 6" strokeWidth="1.5" />
            <line x1="80" y1="200" x2="860" y2="200" stroke="rgba(56, 189, 248, 0.3)" strokeDasharray="8 6" strokeWidth="2" />
            <line x1="460" y1="50" x2="460" y2="350" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

            {/* Axis Labels */}
            <text x="460" y="390" fill="#94a3b8" fontSize="16" fontFamily="monospace" textAnchor="middle">
              Logit Score z = wᵀx + b (Linear Combiner)
            </text>
            <text x="30" y="205" fill="#38bdf8" fontSize="15" fontFamily="monospace" fontWeight="700">
              P=0.5
            </text>
            <text x="30" y="55" fill="#10b981" fontSize="15" fontFamily="monospace" fontWeight="700">
              P=1.0
            </text>
            <text x="30" y="355" fill="#f43f5e" fontSize="15" fontFamily="monospace" fontWeight="700">
              P=0.0
            </text>

            {/* Decision Threshold Zone Labels */}
            <rect x="80" y="200" width="380" height="150" fill="rgba(244, 63, 94, 0.05)" />
            <rect x="460" y="50" width="400" height="150" fill="rgba(16, 185, 129, 0.05)" />
            <text x="240" y="325" fill="#f43f5e" fontSize="15" fontWeight="bold" opacity="0.8">
              Class 0 Region (P &lt; 0.5)
            </text>
            <text x="680" y="85" fill="#10b981" fontSize="15" fontWeight="bold" opacity="0.8">
              Class 1 Region (P ≥ 0.5)
            </text>

            {/* Sigmoid S-Curve */}
            <path d={sigmoidPath} fill="none" stroke="url(#sigmoidGrad)" strokeWidth="5" strokeLinecap="round" />

            {/* Real Data Points */}
            {points.map((pt, idx) => {
              const cx = mapZ(pt.z);
              const cy = mapProb(pt.prob);
              const isClass1 = pt.label === 1;

              return (
                <g key={idx}>
                  <circle
                    cx={cx}
                    cy={cy}
                    r="8"
                    fill={isClass1 ? "#10b981" : "#f43f5e"}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                  <line
                    x1={cx}
                    y1={cy}
                    x2={cx}
                    y2={isClass1 ? 50 : 350}
                    stroke={isClass1 ? "rgba(16,185,129,0.3)" : "rgba(244,63,94,0.3)"}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
                  />
                </g>
              );
            })}

            {/* Active Dynamic Test Point with Projection */}
            <g>
              <line
                x1={mapZ(activeZ)}
                y1="50"
                x2={mapZ(activeZ)}
                y2="350"
                stroke="#38bdf8"
                strokeWidth="2.5"
                strokeDasharray="4 4"
              />
              <circle
                cx={mapZ(activeZ)}
                cy={mapProb(activeProb)}
                r={14 + pulse}
                fill={activePred === 1 ? "#10b981" : "#f43f5e"}
                stroke="#38bdf8"
                strokeWidth="3.5"
              />
            </g>
          </svg>
        </div>

        {/* Live Inference Prediction & Invariants Dashboard */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "16px" }}>
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(56, 189, 248, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Hypothesis Formula</div>
            <div style={{ fontSize: "18px", color: "#38bdf8", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              σ(z) = 1 / (1 + e⁻ᶻ)
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: `1.5px solid ${activePred === 1 ? "#10b981" : "#f43f5e"}`, borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Current Sample Probability</div>
            <div style={{ fontSize: "18px", color: activePred === 1 ? "#10b981" : "#f43f5e", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              z = {activeZ.toFixed(2)} ➔ P(Y=1) = {(activeProb * 100).toFixed(1)}%
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Loss Function</div>
            <div style={{ fontSize: "15px", color: "#f8fafc", fontFamily: "monospace", fontWeight: 700, marginTop: "4px" }}>
              Binary Cross-Entropy (Log-Loss)
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 2. GRADIENT DESCENT LOSS OPTIMIZATION & CONVERGENCE VISUAL
// =========================================================================
export interface GradientDescentProps {
  visual_data?: {
    title?: string;
    learning_rate?: number;
    steps?: Array<{ step: number; w: number; loss: number }>;
    formula?: string;
  };
  text?: string;
}

export const GradientDescentLossVisual: React.FC<GradientDescentProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const title = visual_data?.title || text || "Gradient Descent: Loss Surface & Optimization Trajectory";
  const alpha = visual_data?.learning_rate ?? 0.15;

  // Real convex parabolic cost curve: J(w) = 2.5 * (w - 2.0)^2 + 10
  // Global minimum at w = 2.0, J = 10
  const steps = [
    { step: 0, w: 5.6, loss: 42.4 },
    { step: 1, w: 4.4, loss: 24.4 },
    { step: 2, w: 3.4, loss: 14.9 },
    { step: 3, w: 2.7, loss: 11.2 },
    { step: 4, w: 2.3, loss: 10.2 },
    { step: 5, w: 2.05, loss: 10.0 },
  ];

  // Animate step progression every 20 frames
  const currentStepIdx = Math.min(steps.length - 1, Math.floor(frame / 20));
  const activeStep = steps[currentStepIdx];

  // SVG Mapping for width 900, height 380
  // w from -0.5 to 6.5 (X: 80 to 820)
  // loss from 5 to 50 (Y: 330 to 50)
  const mapW = (w: number) => 80 + ((w + 0.5) / 7.0) * 740;
  const mapLoss = (l: number) => 330 - ((l - 5) / 45.0) * 270;

  // Parabolic Curve points
  const curvePoints: string[] = [];
  for (let w = -0.5; w <= 6.5; w += 0.2) {
    const l = 2.5 * Math.pow(w - 2.0, 2) + 10;
    curvePoints.push(`${mapW(w).toFixed(1)},${mapLoss(l).toFixed(1)}`);
  }
  const parabolaPath = `M ${curvePoints.join(" L ")}`;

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
        <div style={{ position: "relative", width: "100%", height: "390px", display: "flex", justifyContent: "center" }}>
          <svg width="900" height="390" viewBox="0 0 900 390" style={{ overflow: "visible" }}>
            <defs>
              <linearGradient id="parabolaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#f43f5e" />
                <stop offset="60%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#10b981" />
              </linearGradient>
            </defs>

            {/* Axes */}
            <line x1="80" y1="330" x2="820" y2="330" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
            <line x1="80" y1="50" x2="80" y2="330" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />

            <text x="450" y="370" fill="#94a3b8" fontSize="16" fontFamily="monospace" textAnchor="middle">
              Parameter Weight (w)
            </text>
            <text x="30" y="55" fill="#38bdf8" fontSize="15" fontFamily="monospace" fontWeight="700">
              Loss J(w)
            </text>

            {/* Global Minimum Vertical Guideline */}
            <line x1={mapW(2.0)} y1="50" x2={mapW(2.0)} y2="330" stroke="rgba(16,185,129,0.3)" strokeDasharray="6 6" strokeWidth="2" />
            <text x={mapW(2.0)} y="45" fill="#10b981" fontSize="14" fontFamily="monospace" fontWeight="bold" textAnchor="middle">
              Global Minimum w* = 2.0
            </text>

            {/* Parabola Cost Curve */}
            <path d={parabolaPath} fill="none" stroke="url(#parabolaGrad)" strokeWidth="4.5" />

            {/* Step Trajectory Arrows */}
            {steps.slice(0, currentStepIdx).map((s, idx) => {
              const next = steps[idx + 1];
              if (!next) return null;
              return (
                <g key={idx}>
                  <line
                    x1={mapW(s.w)}
                    y1={mapLoss(s.loss)}
                    x2={mapW(next.w)}
                    y2={mapLoss(next.loss)}
                    stroke="#10b981"
                    strokeWidth="3"
                    strokeDasharray="4 3"
                  />
                  <circle cx={mapW(s.w)} cy={mapLoss(s.loss)} r="7" fill="#38bdf8" stroke="#ffffff" strokeWidth="2" />
                </g>
              );
            })}

            {/* Current Active Ball */}
            <circle
              cx={mapW(activeStep.w)}
              cy={mapLoss(activeStep.loss)}
              r="12"
              fill="#10b981"
              stroke="#ffffff"
              strokeWidth="3"
            />
          </svg>
        </div>

        {/* Live Mathematical Convergence Dashboard */}
        <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr", gap: "16px" }}>
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(56, 189, 248, 0.3)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Weight Update Rule</div>
            <div style={{ fontSize: "16px", color: "#38bdf8", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              w := w - α · ∇J(w)
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Learning Rate (α)</div>
            <div style={{ fontSize: "18px", color: "#f8fafc", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              α = {alpha}
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Iteration Step</div>
            <div style={{ fontSize: "18px", color: "#38bdf8", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              t = {activeStep.step} / {steps.length - 1}
            </div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid rgba(16, 185, 129, 0.4)", borderRadius: "14px", padding: "14px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Cost J(w)</div>
            <div style={{ fontSize: "18px", color: "#10b981", fontFamily: "monospace", fontWeight: 800, marginTop: "4px" }}>
              {activeStep.loss.toFixed(2)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 3. CONFUSION MATRIX & CLASSIFICATION EVALUATION METRICS VISUAL
// =========================================================================
export interface ConfusionMatrixProps {
  visual_data?: {
    title?: string;
    tp?: number;
    fp?: number;
    fn?: number;
    tn?: number;
    class_positive?: string;
    class_negative?: string;
  };
  text?: string;
}

export const ConfusionMatrixVisual: React.FC<ConfusionMatrixProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const title = visual_data?.title || text || "Model Evaluation: Confusion Matrix & Diagnostic Metrics";

  const tp = visual_data?.tp ?? 85;
  const fp = visual_data?.fp ?? 12;
  const fn = visual_data?.fn ?? 8;
  const tn = visual_data?.tn ?? 145;

  const total = tp + fp + fn + tn;
  const precision = (tp / (tp + fp)) * 100;
  const recall = (tp / (tp + fn)) * 100;
  const f1 = 2 * ((precision * recall) / (precision + recall));
  const accuracy = ((tp + tn) / total) * 100;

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
          padding: "40px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "30px",
          width: "100%",
          maxWidth: "1480px",
        }}
      >
        {/* Matrix Grid */}
        <div style={{ display: "flex", justifyContent: "center", gap: "24px", alignItems: "center" }}>
          {/* Y-Axis Label */}
          <div style={{ transform: "rotate(-90deg)", fontSize: "16px", fontWeight: 800, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "2px" }}>
            Actual Ground Truth
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {/* X-Axis Column Headers */}
            <div style={{ display: "grid", gridTemplateColumns: "220px 220px", gap: "16px", textAlign: "center", fontSize: "14px", fontWeight: 800, color: "#38bdf8" }}>
              <div>PREDICTED POSITIVE</div>
              <div>PREDICTED NEGATIVE</div>
            </div>

            {/* Row 1: Actual Positive */}
            <div style={{ display: "grid", gridTemplateColumns: "220px 220px", gap: "16px" }}>
              {/* True Positive */}
              <div style={{ backgroundColor: "rgba(16, 185, 129, 0.15)", border: "2px solid #10b981", borderRadius: "18px", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "13px", color: "#10b981", fontWeight: 800 }}>TRUE POSITIVE (TP)</div>
                <div style={{ fontSize: "42px", fontWeight: 900, color: "#ffffff", margin: "6px 0" }}>{tp}</div>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Correct Positive Detections</div>
              </div>

              {/* False Negative */}
              <div style={{ backgroundColor: "rgba(244, 63, 94, 0.12)", border: "2px solid #f43f5e", borderRadius: "18px", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "13px", color: "#f43f5e", fontWeight: 800 }}>FALSE NEGATIVE (FN)</div>
                <div style={{ fontSize: "42px", fontWeight: 900, color: "#ffffff", margin: "6px 0" }}>{fn}</div>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Type II Error (Missed Positives)</div>
              </div>
            </div>

            {/* Row 2: Actual Negative */}
            <div style={{ display: "grid", gridTemplateColumns: "220px 220px", gap: "16px" }}>
              {/* False Positive */}
              <div style={{ backgroundColor: "rgba(245, 158, 11, 0.12)", border: "2px solid #f59e0b", borderRadius: "18px", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "13px", color: "#f59e0b", fontWeight: 800 }}>FALSE POSITIVE (FP)</div>
                <div style={{ fontSize: "42px", fontWeight: 900, color: "#ffffff", margin: "6px 0" }}>{fp}</div>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Type I Error (False Alarms)</div>
              </div>

              {/* True Negative */}
              <div style={{ backgroundColor: "rgba(56, 189, 248, 0.15)", border: "2px solid #38bdf8", borderRadius: "18px", padding: "20px", textAlign: "center" }}>
                <div style={{ fontSize: "13px", color: "#38bdf8", fontWeight: 800 }}>TRUE NEGATIVE (TN)</div>
                <div style={{ fontSize: "42px", fontWeight: 900, color: "#ffffff", margin: "6px 0" }}>{tn}</div>
                <div style={{ fontSize: "11px", color: "#94a3b8" }}>Correct Rejections</div>
              </div>
            </div>
          </div>
        </div>

        {/* Diagnostic Metrics Calculated Live */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px" }}>
          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid #10b981", borderRadius: "16px", padding: "16px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Precision (PPV)</div>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#10b981", margin: "4px 0" }}>{precision.toFixed(1)}%</div>
            <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "monospace" }}>TP / (TP + FP)</div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid #38bdf8", borderRadius: "16px", padding: "16px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Recall (Sensitivity)</div>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#38bdf8", margin: "4px 0" }}>{recall.toFixed(1)}%</div>
            <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "monospace" }}>TP / (TP + FN)</div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid #a855f7", borderRadius: "16px", padding: "16px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>F1-Score</div>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#a855f7", margin: "4px 0" }}>{f1.toFixed(1)}%</div>
            <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "monospace" }}>Harmonic Mean</div>
          </div>

          <div style={{ backgroundColor: "rgba(30, 41, 59, 0.7)", border: "1px solid #06b6d4", borderRadius: "16px", padding: "16px 20px" }}>
            <div style={{ fontSize: "12px", color: "#94a3b8", textTransform: "uppercase", fontWeight: 700 }}>Accuracy</div>
            <div style={{ fontSize: "28px", fontWeight: 900, color: "#06b6d4", margin: "4px 0" }}>{accuracy.toFixed(1)}%</div>
            <div style={{ fontSize: "11px", color: "#64748b", fontFamily: "monospace" }}>(TP + TN) / Total</div>
          </div>
        </div>
      </div>
    </div>
  );
};


// =========================================================================
// 4. NEURAL NETWORK & MULTI-LAYER PERCEPTRON (MLP) VISUAL
// =========================================================================
export interface NeuralNetworkProps {
  visual_data?: {
    title?: string;
    layers?: Array<{ name: string; nodes: string[]; activation?: string }>;
  };
  text?: string;
}

export const NeuralNetworkPerceptronVisual: React.FC<NeuralNetworkProps> = ({ visual_data, text }) => {
  const frame = useCurrentFrame();
  const title = visual_data?.title || text || "Deep Learning: Multi-Layer Perceptron (MLP) Forward Pass";
  const wave = (frame * 3) % 200;

  const layers = [
    { name: "Input Layer (X)", nodes: ["x₁: Feature", "x₂: Weight", "x₃: Bias", "x₄: Context"], color: "#38bdf8" },
    { name: "Hidden Layer 1 (ReLU)", nodes: ["h₁₁", "h₁₂", "h₁₃", "h₁₄", "h₁₅"], color: "#a855f7" },
    { name: "Hidden Layer 2 (ReLU)", nodes: ["h₂₁", "h₂₂", "h₂₃"], color: "#ec4899" },
    { name: "Output Layer (Softmax)", nodes: ["ŷ₁: Target A", "ŷ₂: Target B"], color: "#10b981" },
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
          padding: "40px 50px",
          boxShadow: "0 30px 60px rgba(0, 0, 0, 0.7)",
          display: "flex",
          flexDirection: "column",
          gap: "24px",
          width: "100%",
          maxWidth: "1480px",
        }}
      >
        {/* Layer Nodes Grid */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", minHeight: "360px" }}>
          {layers.map((layer, lIdx) => (
            <div key={lIdx} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "16px", zIndex: 2 }}>
              <div style={{ fontSize: "14px", fontWeight: 800, color: layer.color, textTransform: "uppercase" }}>
                {layer.name}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
                {layer.nodes.map((node, nIdx) => (
                  <div
                    key={nIdx}
                    style={{
                      backgroundColor: "rgba(30, 41, 59, 0.8)",
                      border: `2px solid ${layer.color}`,
                      borderRadius: "16px",
                      padding: "10px 18px",
                      fontSize: "14px",
                      fontWeight: 700,
                      color: "#f8fafc",
                      boxShadow: `0 0 15px ${layer.color}40`,
                      minWidth: "120px",
                      textAlign: "center",
                    }}
                  >
                    {node}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Forward Pass & Backprop Math Banner */}
        <div style={{ backgroundColor: "rgba(10, 15, 30, 0.6)", border: "1px solid rgba(255, 255, 255, 0.08)", borderRadius: "14px", padding: "14px 24px", display: "flex", justifyContent: "space-between", fontSize: "14px", color: "#94a3b8" }}>
          <div>⚡ <strong>Linear Affine Transformation:</strong> z^[l] = W^[l] · a^[l-1] + b^[l]</div>
          <div>🔥 <strong>Non-Linear Activation:</strong> a^[l] = g(z^[l]) = max(0, z^[l]) [ReLU]</div>
          <div>🔄 <strong>Chain Rule Optimization:</strong> ∂J/∂W = (∂J/∂z) · (∂z/∂W)</div>
        </div>
      </div>
    </div>
  );
};
