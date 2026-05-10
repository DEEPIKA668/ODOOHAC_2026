"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Compass, Lock, Mail, Sparkles } from "lucide-react";

export default function AuthLoginPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("demo@traveloop.ai");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await signIn("traveloop-demo", {
      email,
      password,
      redirect: true,
      callbackUrl: "/",
    });
    if (res?.error) {
      setError("Invalid credentials — use the demo pair below.");
      setBusy(false);
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 py-16">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(168,85,247,0.25),transparent_45%),radial-gradient(circle_at_80%_10%,rgba(6,182,212,0.2),transparent_40%),radial-gradient(circle_at_50%_90%,rgba(59,130,246,0.12),transparent_45%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="glass-panel rounded-[2rem] p-8 md:p-10 border border-white/10 shadow-[0_0_80px_rgba(168,85,247,0.15)]">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-primary to-secondary neon-border flex items-center justify-center shrink-0">
              <Compass className="w-8 h-8 text-white" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-gray-500">
                Traveloop OS
              </p>
              <h1 className="text-2xl md:text-3xl font-semibold text-white">
                Enter your travel orbit
              </h1>
            </div>
          </div>

          <div className="flex rounded-2xl bg-white/5 p-1 mb-8 border border-white/10">
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`flex-1 rounded-xl py-2.5 text-sm font-medium transition-all ${
                mode === "signin"
                  ? "bg-white/10 text-white shadow-inner"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`flex-1 rounded-xl py-2.5 text-sm font-medium transition-all flex items-center justify-center gap-1 ${
                mode === "signup"
                  ? "bg-white/10 text-white shadow-inner"
                  : "text-gray-500 hover:text-gray-300"
              }`}
            >
              New traveler
              <Sparkles className="w-4 h-4 text-secondary" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                <input
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  placeholder="you@traveloop.ai"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                <input
                  type="password"
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {mode === "signup" && (
              <motion.p
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="text-xs text-gray-400 rounded-xl border border-secondary/20 bg-secondary/5 px-4 py-3"
              >
                Signup is visual-only for the hackathon shell — use demo
                credentials below. Full identity flows plug in via your auth
                backend.
              </motion.p>
            )}

            {error && (
              <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2">
                {error}
              </p>
            )}

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              disabled={busy}
              type="submit"
              className="w-full py-3.5 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-secondary neon-border disabled:opacity-50"
            >
              {busy
                ? "Authorizing…"
                : mode === "signin"
                  ? "Authorize session"
                  : "Create Traveloop ID"}
            </motion.button>
          </form>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">
              Demo operator
            </p>
            <p className="text-sm text-gray-300 font-mono">
              demo@traveloop.ai · traveloop2026
            </p>
          </div>

          <p className="mt-8 text-center text-xs text-gray-500">
            Public itineraries:{" "}
            <Link
              href="/share/neo-tokyo-preview"
              className="text-secondary hover:underline"
            >
              /share/neo-tokyo-preview
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
