"use client";
import { useCallback, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Cloud, Thermometer, AlertCircle, Send, Loader2 } from "lucide-react";
import { useTraveloopStore } from "@/store/useTraveloopStore";

const recommendations = [
  {
    title: "Weather Alert",
    description: "Rain expected. Waterproof jacket added to essentials.",
    icon: Cloud,
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    title: "Temperature",
    description: "High of 28°C. Light, breathable clothing recommended.",
    icon: Thermometer,
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    title: "Activity-Based",
    description: "Hiking added to itinerary. Include trail shoes.",
    icon: AlertCircle,
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
];

export function AIPackingAssistant() {
  const weather = useTraveloopStore((s) => s.weather);
  const trips = useTraveloopStore((s) => s.trips);
  const primaryTrip = trips.find((t) => t.status === "upcoming") ?? trips[0];

  const contextLine = useMemo(() => {
    const w0 = weather?.days?.[0];
    const city = weather?.city || primaryTrip?.destination || "your destination";
    if (!w0) return `Trip: ${city}`;
    return `Trip: ${city} · Today: ${w0.condition}, ${w0.high}°/${w0.low}° · Rain ${w0.rainfall}% · UV ${w0.uvIndex}/11`;
  }, [weather, primaryTrip]);

  type Msg = { role: "user" | "assistant"; content: string };
  const [openChat, setOpenChat] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([
    {
      role: "assistant",
      content:
        "Tell me your trip city + activities and I’ll generate a tight packing plan with essentials, weather pivots, and weight-conscious swaps.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    setError(null);
    const next: Msg = { role: "user", content: text };
    setMessages((m) => [...m, next]);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content:
                `You are Traveloop Packing Agent. Return a packing checklist grouped by categories, plus 3 AI warnings.` +
                ` Keep it under 14 bullet lines. Use concise bullets.\n` +
                `${contextLine}\n\nUser request: ${text}`,
            },
          ],
        }),
      });
      const data = (await res.json()) as { content?: string; error?: string; hint?: string; detail?: string };
      if (!res.ok) {
        setError([data.error ?? data.detail ?? `Request failed (${res.status})`, data.hint].filter(Boolean).join(" — "));
        return;
      }
      const reply = data.content?.trim();
      if (reply) setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setError("Network error — is the dev server running?");
    } finally {
      setLoading(false);
    }
  }, [input, loading, contextLine]);

  return (
    <div className="glass-panel p-6 rounded-3xl sticky top-24 h-fit">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 bg-primary/20 rounded-lg">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-bold text-white">AI Packing Assistant</h2>
      </div>

      <div className="space-y-4">
        {recommendations.map((rec, index) => {
          const Icon = rec.icon;
          return (
            <motion.div
              key={rec.title}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border ${rec.bg} border-current/30 group hover:border-current/50 transition-all cursor-pointer`}
            >
              <div className="flex gap-3">
                <Icon className={`w-5 h-5 ${rec.color} flex-shrink-0 mt-0.5`} />
                <div>
                  <h3 className={`font-medium ${rec.color} text-sm`}>
                    {rec.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1">
                    {rec.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => setOpenChat((v) => !v)}
        className="w-full mt-6 py-2 px-4 bg-primary/20 border border-primary/30 rounded-xl text-sm font-medium text-primary hover:bg-primary/30 transition-colors"
      >
        {openChat ? "Close Packing Chat" : "Generate Full Recommendations"}
      </button>

      <AnimatePresence>
        {openChat ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="mt-4 rounded-2xl border border-white/10 bg-white/5 overflow-hidden"
          >
            <div className="px-4 py-3 border-b border-white/10">
              <p className="text-xs text-gray-500 uppercase tracking-wider">
                {contextLine}
              </p>
            </div>
            <div className="p-4 max-h-[240px] overflow-y-auto space-y-3">
              {messages.map((m, i) => (
                <div
                  key={`${i}-${m.role}`}
                  className={
                    m.role === "user"
                      ? "ml-auto max-w-[90%] bg-primary/20 border border-primary/30 px-3 py-2 rounded-2xl rounded-tr-none"
                      : "mr-auto max-w-[95%] glass px-3 py-2 rounded-2xl rounded-tl-none"
                  }
                >
                  <p className="text-xs text-gray-200 whitespace-pre-wrap">{m.content}</p>
                </div>
              ))}
              {loading ? (
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-primary" />
                  Packing agent thinking…
                </div>
              ) : null}
              {error ? (
                <p className="text-xs text-red-300 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                  {error}
                </p>
              ) : null}
            </div>
            <div className="p-3 border-t border-white/10">
              <div className="relative flex items-center">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="e.g., 5 days rain + hiking + city nightlife"
                  className="w-full bg-black/40 border border-white/10 rounded-full pl-4 pr-12 py-2.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-primary"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={send}
                  disabled={loading || !input.trim()}
                  className="absolute right-1.5 p-2 bg-primary rounded-full text-white hover:bg-primary/90 transition-colors disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="mt-6 p-3 bg-primary/10 border border-primary/20 rounded-xl">
        <p className="text-xs text-gray-300 italic">
          💡 Tip: Check the weather forecast for updated recommendations as your trip date approaches.
        </p>
      </div>
    </div>
  );
}
