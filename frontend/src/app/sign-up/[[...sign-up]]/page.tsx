import Link from "next/link";
import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <main className="min-h-screen bg-[#070b14] text-slate-100 flex flex-col items-center justify-center p-4 relative overflow-hidden selection:bg-cyan-500 selection:text-black">
      {/* Background Ambient Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-gradient-to-tr from-indigo-500/15 via-purple-600/15 to-transparent rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Brand Header */}
      <div className="flex flex-col items-center mb-6 text-center">
        <Link href="/" className="flex items-center gap-3 mb-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:scale-105 transition transform">
            <span className="text-white font-black text-xl">L</span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-wide flex items-center gap-2">
            Learnify <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-cyan-400 font-mono">AI</span>
          </h1>
        </Link>
        <p className="text-xs text-slate-400 font-mono">Autonomous Course & Video Studio</p>
      </div>

      {/* Clerk Sign-Up Card Container */}
      <div className="w-full max-w-md p-1 rounded-3xl bg-gradient-to-b from-indigo-500/25 via-slate-800/40 to-slate-900/60 shadow-2xl shadow-indigo-500/10">
        <div className="rounded-[22px] bg-[#0b1326] p-4 sm:p-6 border border-slate-800 flex justify-center">
          <SignUp
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-transparent shadow-none border-none p-0 w-full",
                headerTitle: "text-2xl font-bold text-white",
                headerSubtitle: "text-slate-400 text-sm",
                socialButtonsBlockButton: "bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 text-white font-medium rounded-xl transition",
                socialButtonsBlockButtonText: "text-slate-200 font-medium",
                dividerLine: "bg-slate-800",
                dividerText: "text-slate-500 text-xs uppercase tracking-wider",
                formFieldLabel: "text-slate-300 font-semibold text-xs tracking-wide",
                formFieldInput: "bg-slate-950/80 border border-slate-700 focus:border-cyan-500 text-white rounded-xl py-2.5 px-3.5 transition",
                formButtonPrimary: "bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold rounded-xl py-3 shadow-lg shadow-cyan-500/25 transition transform hover:-translate-y-0.5",
                footerActionLink: "text-cyan-400 hover:text-cyan-300 font-semibold",
                footerActionText: "text-slate-400 text-sm",
              },
            }}
          />
        </div>
      </div>

      {/* Footer text */}
      <p className="mt-6 text-xs text-slate-500 font-mono">
        Learnify AI • Free Registration
      </p>
    </main>
  );
}
