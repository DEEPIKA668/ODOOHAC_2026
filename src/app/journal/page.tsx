"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { PageTransition } from "@/components/layout/PageTransition";
import { useTraveloopStore } from "@/store/useTraveloopStore";
import { BookOpen, Loader2, Mic2, Sparkles } from "lucide-react";

export default function JournalPage() {
  const journal = useTraveloopStore((s) => s.journal);
  const addJournalEntry = useTraveloopStore((s) => s.addJournalEntry);
  const trips = useTraveloopStore((s) => s.trips);

  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [mood, setMood] = useState("Reflective");
  const [tripId, setTripId] = useState<string | "">("");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !body.trim() || saving) return;
    setSaving(true);
    const t = title.trim();
    const b = body.trim();
    let aiSummary = "Journal saved.";
    try {
      const res = await fetch("/api/journal/summarize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: t, body: b, mood }),
      });
      const data = (await res.json()) as {
        summary?: string | null;
        fallback?: string;
      };
      aiSummary = data.summary?.trim() || data.fallback || aiSummary;
    } catch {
      aiSummary = "Summary skipped (offline). Entry saved.";
    }
    addJournalEntry({
      tripId: tripId || null,
      title: t,
      body: b,
      mood,
      aiSummary,
    });
    setTitle("");
    setBody("");
    setSaving(false);
  }

  return (
    <PageTransition>
      <div className="flex flex-col gap-8 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <h1 className="text-4xl font-bold mb-2">Trip notes / journal</h1>
            <p className="text-gray-400 max-w-xl">
              Neural journal with inline AI summaries — every entry feeds your
              Travel Twin and multi-agent consensus layer.
            </p>
          </div>
          <div className="flex items-center gap-3 glass px-4 py-3 rounded-2xl border border-white/10">
            <Mic2 className="w-5 h-5 text-secondary" />
            <span className="text-sm text-gray-300">
              Voice capture plugs into this stream next.
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-8">
          <motion.form
            onSubmit={handleAdd}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="xl:col-span-2 glass-panel rounded-3xl p-6 md:p-8 border border-white/10 h-fit space-y-5"
          >
            <div className="flex items-center gap-3 mb-2">
              <BookOpen className="w-6 h-6 text-primary" />
              <h2 className="text-lg font-semibold text-white">New entry</h2>
            </div>

            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Linked trip (optional)
              </label>
              <select
                value={tripId}
                onChange={(e) => setTripId(e.target.value)}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/40"
              >
                <option value="">Floating note · no trip anchor</option>
                {trips.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Title
              </label>
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40"
                placeholder="Pulse check above Shibuya"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Mood tag
              </label>
              <input
                value={mood}
                onChange={(e) => setMood(e.target.value)}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>

            <div>
              <label className="text-xs text-gray-500 uppercase tracking-wider">
                Entry
              </label>
              <textarea
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={5}
                className="mt-2 w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                placeholder="What shifted today? Agents learn from this tone."
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-primary to-secondary neon-border flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {saving ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Sparkles className="w-5 h-5" />
              )}
              {saving ? "Synthesizing summary…" : "Commit to neural journal"}
            </button>
          </motion.form>

          <div className="xl:col-span-3 space-y-4">
            {journal.map((entry, index) => (
              <motion.article
                key={entry.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06 }}
                className="glass-panel rounded-3xl p-6 border border-white/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <h3 className="text-xl font-semibold text-white">
                    {entry.title}
                  </h3>
                  <span className="text-xs px-3 py-1 rounded-full bg-secondary/15 text-secondary border border-secondary/30">
                    {entry.mood}
                  </span>
                </div>
                <p className="text-gray-300 whitespace-pre-wrap leading-relaxed">
                  {entry.body}
                </p>
                {entry.aiSummary && (
                  <div className="mt-4 text-xs text-gray-400 border-t border-white/10 pt-4 flex gap-2 items-start">
                    <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>{entry.aiSummary}</span>
                  </div>
                )}
                <p className="mt-3 text-[11px] text-gray-600">
                  {new Date(entry.createdAt).toLocaleString()}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
