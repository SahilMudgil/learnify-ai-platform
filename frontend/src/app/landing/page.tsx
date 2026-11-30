import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function LandingShowcasePage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  const sampleTopics = [
    { name: "Binary Search", icon: "⚡", category: "DSA" },
    { name: "Singly Linked Lists", icon: "🔗", category: "DSA" },
    { name: "TCP 3-Way Handshake", icon: "🌐", category: "Networks" },
    { name: "OSI 7-Layer Model", icon: "📦", category: "Networks" },
    { name: "Self-Balancing AVL Trees", icon: "🌲", category: "DSA" },
    { name: "Merge Sort Partitioning", icon: "📊", category: "DSA" },
    { name: "Database Normalization (BCNF)", icon: "🗄️", category: "DBMS" },
    { name: "Transformer Self-Attention", icon: "🤖", category: "AI / ML" },
  ];

  const features = [
    {
      title: "1080p Animated Video Engine",
      badge: "Remotion React",
      icon: "🎥",
      desc: "Broadcast-quality motion graphics with animated RAM memory ribbons, pointer tracking arrows, hierarchical tree graphs, and TCP protocol timelines.",
      gradient: "from-cyan-500/20 to-blue-600/10",
      border: "border-cyan-500/30",
    },
    {
      title: "Multi-Agent AI Studio",
      badge: "Groq 120B + Gemini",
      icon: "🧠",
      desc: "Topic Agent, Visual Planner, and LLM-as-a-Judge QA work in concert to formulate rigorous university syllabi, code examples, and timing scripts.",
      gradient: "from-indigo-500/20 to-purple-600/10",
      border: "border-indigo-500/30",
    },
    {
      title: "Frame-Locked Voiceover Sync",
      badge: "Neural Audio",
      icon: "🎙️",
      desc: "Microsoft Edge Neural TTS voiceovers measured in centiseconds via Mutagen, ensuring subtitles and visual animations stay in lockstep.",
      gradient: "from-emerald-500/20 to-teal-600/10",
      border: "border-emerald-500/30",
    },
    {
      title: "TypeSafe Jev Guardrails",
      badge: "System One Fast-Path",
      icon: "🛡️",
      desc: "Sub-200ms anti-hallucination, adversarial prompt injection interception, and strict topical focus powered by TypeSafe AI System One.",
      gradient: "from-amber-500/20 to-orange-600/10",
      border: "border-amber-500/30",
    },
    {
      title: "Master Academic Curriculum",
      badge: "Textbook Grounded",
      icon: "📚",
      desc: "Grounded in standard academic textbooks across Data Structures, DBMS, Computer Networks, and Machine Learning for authoritative accuracy.",
      gradient: "from-violet-500/20 to-fuchsia-600/10",
      border: "border-violet-500/30",
    },
    {
      title: "Contextual AI Tutor Drawer",
      badge: "Interactive Chat",
      icon: "💬",
      desc: "Slide-out AI Tutor that answers technical student inquiries with full context of the open lesson, code snippets, and active video frame.",
      gradient: "from-pink-500/20 to-rose-600/10",
      border: "border-pink-500/30",
    },
  ];

  return (
    <div className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col font-sans selection:bg-cyan-500 selection:text-black relative overflow-x-hidden">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[550px] bg-gradient-to-b from-cyan-500/15 via-indigo-600/10 to-transparent blur-[140px] pointer-events-none -z-10" />
      <div className="absolute top-[800px] -left-64 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[150px] pointer-events-none -z-10" />

      {/* Top Navbar */}
      <header className="border-b border-slate-800/80 bg-slate-900/60 backdrop-blur-xl sticky top-0 z-50 px-6 sm:px-12 py-4 flex justify-between items-center shadow-lg">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/25">
            <span className="text-white font-black text-xl">L</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
              Learnify <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 font-mono">AI</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
              Autonomous Course & Video Studio
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-3">
          <Link
            href="/sign-in"
            className="px-4 py-2 text-sm font-semibold text-slate-200 hover:text-white transition"
          >
            Sign In
          </Link>
          <Link
            href="/sign-up"
            className="px-5 py-2 rounded-xl text-sm font-bold bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/20 transition"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-16 pb-20 px-6 sm:px-12 max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 text-cyan-300 text-xs sm:text-sm font-semibold shadow-lg shadow-cyan-500/10 mb-8 backdrop-blur-xl">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span>Platform Architecture & Visual Engine Overview</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1] max-w-5xl mb-6">
          Master Complex Computer Science with{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
            Animated 1080p Videos
          </span>
        </h1>

        <div className="flex items-center gap-4 mb-16">
          <Link
            href="/sign-in"
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold text-sm shadow-lg shadow-cyan-500/25 transition"
          >
            Launch Studio ➔
          </Link>
        </div>
      </section>

      {/* Bento Grid */}
      <section className="py-16 px-6 sm:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className={`rounded-3xl p-8 bg-gradient-to-b ${feat.gradient} bg-slate-900/60 border ${feat.border} shadow-xl backdrop-blur-xl flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl p-3 rounded-2xl bg-slate-950/80 border border-slate-800 shadow-inner">
                    {feat.icon}
                  </span>
                  <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-950 border border-slate-800 text-slate-300">
                    {feat.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-800/80 bg-slate-950/90 py-6 px-6 text-center text-xs text-slate-500">
        Learnify AI Platform Showcase
      </footer>
    </div>
  );
}
