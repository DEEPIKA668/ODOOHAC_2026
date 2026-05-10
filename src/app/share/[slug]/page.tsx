"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MOCK_SHARED_TRIPS } from "@/lib/mock-data";
import { Compass, Globe2, ShieldCheck, Sparkles } from "lucide-react";

export default function SharedTripPage({
  params,
}: {
  params: { slug: string };
}) {
  const shared = MOCK_SHARED_TRIPS.find((s) => s.slug === params.slug);
  if (!shared || !shared.isPublic) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-gray-400 px-6">
        <p>This shared orbit is unavailable or private.</p>
        <Link href="/auth/login" className="text-secondary hover:underline">
          Request access
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16 relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.2),transparent_50%),radial-gradient(ellipse_at_bottom,rgba(6,182,212,0.15),transparent_55%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-2xl glass-panel rounded-[2rem] p-8 md:p-12 border border-white/10"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-secondary flex items-center justify-center neon-border">
            <Globe2 className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gray-500">
              Shared orbit · read-only
            </p>
            <h1 className="text-3xl font-bold text-white">{shared.title}</h1>
          </div>
        </div>

        <p className="text-secondary flex items-center gap-2 text-lg mb-8">
          <Compass className="w-5 h-5" />
          {shared.destination}
        </p>

        <div className="space-y-4 mb-10">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            AI synthesis
          </h2>
          <ul className="space-y-3">
            {shared.highlights.map((line) => (
              <li
                key={line}
                className="flex gap-3 items-start text-gray-200 text-sm md:text-base leading-relaxed"
              >
                <ShieldCheck className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-4">
          <Link
            href="/auth/login"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold neon-border"
          >
            Launch full OS
          </Link>
          <Link
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 transition-colors"
          >
            Product home
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
