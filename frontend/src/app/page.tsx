import Link from "next/link";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function LoginPage() {
  const { userId } = await auth();

  if (userId) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col items-center justify-center p-6 relative overflow-hidden selection:bg-cyan-500 selection:text-black">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[550px] bg-gradient-to-tr from-cyan-500/15 via-indigo-600/15 to-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Centered Glassmorphic Login Gateway Card */}
      <div className="w-full max-w-lg rounded-3xl p-1 bg-gradient-to-b from-cyan-500/30 via-slate-800/50 to-slate-900/80 shadow-2xl shadow-cyan-500/10 backdrop-blur-2xl">
        <div className="rounded-[22px] bg-[#0b1326]/90 p-8 sm:p-10 border border-slate-800/80 text-center flex flex-col items-center">
          {/* Logo Badge */}
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-xl shadow-cyan-500/30 mb-5">
            <span className="text-white font-black text-2xl">L</span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight mb-2">
            Learnify <span className="bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent">AI</span>
          </h1>

          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 font-semibold mb-4">
            Autonomous Course & Video Studio
          </p>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-sm mb-6">
            Autonomous AI-Powered Course Curriculum & 1080p Animated Video Lectures on Demand.
          </p>

          {/* Capability Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <span className="text-[11px] px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
              🎥 1080p Remotion
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
              🧠 Groq & Gemini Agents
            </span>
            <span className="text-[11px] px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-slate-300">
              💬 24/7 AI Tutor
            </span>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Link
              href="/sign-in"
              className="flex-1 py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white shadow-lg shadow-cyan-500/25 transition transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              <span>Sign In to Account</span>
              <span className="text-base">➔</span>
            </Link>
            <Link
              href="/sign-up"
              className="flex-1 py-3.5 px-6 rounded-xl font-semibold text-sm bg-slate-900 hover:bg-slate-800 border border-slate-700/80 text-slate-200 hover:text-white transition flex items-center justify-center"
            >
              Create Account
            </Link>
          </div>

          {/* Security / System status */}
          <div className="mt-8 pt-6 border-t border-slate-800/80 w-full flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Studio Online
            </span>
            <Link href="/landing" className="text-cyan-400 hover:text-cyan-300 transition">
              Overview & Features →
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
