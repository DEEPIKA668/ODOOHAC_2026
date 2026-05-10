"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, Loader2 } from "lucide-react";

type Msg = { role: "user" | "assistant"; content: string };

const WELCOME: Msg = {
  role: "assistant",
  content:
    "I'm wired to your local Ollama model. Ask for itinerary changes, weather pivots, or hidden spots — I'll keep answers tight and actionable.",
};

export function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ollamaStatus, setOllamaStatus] = useState<string>("Ollama · local");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    void (async () => {
      try {
        const res = await fetch("/api/ollama/models");
        const data = (await res.json()) as {
          ok?: boolean;
          selected?: string;
          selectionAuto?: boolean;
          models?: string[];
        };
        if (cancelled) return;
        if (data.selected) {
          setOllamaStatus(
            data.selectionAuto
              ? `Ollama · ${data.selected} (auto)`
              : `Ollama · ${data.selected}`
          );
        } else if (!data.ok) {
          setOllamaStatus("Ollama · offline?");
        }
      } catch {
        if (!cancelled) setOllamaStatus("Ollama · unreachable");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const scrollToEnd = () => {
    requestAnimationFrame(() => {
      listRef.current?.scrollTo({
        top: listRef.current.scrollHeight,
        behavior: "smooth",
      });
    });
  };

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const nextUser: Msg = { role: "user", content: text };
    setInput("");
    setError(null);
    setMessages((m) => [...m, nextUser]);
    setLoading(true);
    scrollToEnd();

    const thread = [...messages, nextUser];

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: thread }),
      });

      const data = (await res.json()) as {
        content?: string;
        error?: string;
        hint?: string;
        detail?: string;
      };

      if (!res.ok) {
        const msg =
          data.error ??
          data.detail ??
          `Request failed (${res.status})`;
        setError([msg, data.hint].filter(Boolean).join(" — "));
        return;
      }

      const reply = data.content?.trim();
      if (reply) {
        setMessages((m) => [...m, { role: "assistant", content: reply }]);
      }
    } catch {
      setError("Network error — is the dev server running?");
    } finally {
      setLoading(false);
      scrollToEnd();
    }
  }, [input, loading, messages]);

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-8 w-[min(100vw-2rem,24rem)] h-[min(100vh-8rem,500px)] glass-panel rounded-3xl flex flex-col z-50 overflow-hidden neon-border"
          >
            <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-white">Traveloop AI</h3>
                  <p className="text-xs text-green-400 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    {ollamaStatus}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={listRef}
              className="flex-1 p-4 overflow-y-auto flex flex-col gap-4"
            >
              {messages.map((msg, i) => (
                <div
                  key={`${i}-${msg.content.slice(0, 24)}`}
                  className={
                    msg.role === "user"
                      ? "self-end bg-primary/20 border border-primary/30 px-4 py-2 rounded-2xl rounded-tr-none max-w-[85%]"
                      : "self-start glass px-4 py-2 rounded-2xl rounded-tl-none max-w-[90%]"
                  }
                >
                  {msg.role === "assistant" ? (
                    <p className="text-sm text-white flex items-start gap-2">
                      <Sparkles className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                      <span>{msg.content}</span>
                    </p>
                  ) : (
                    <p className="text-sm text-white">{msg.content}</p>
                  )}
                </div>
              ))}
              {loading ? (
                <div className="self-start glass px-4 py-2 rounded-2xl rounded-tl-none flex items-center gap-2 text-sm text-gray-300">
                  <Loader2 className="w-4 h-4 animate-spin text-primary" />
                  Thinking…
                </div>
              ) : null}
              {error ? (
                <p className="text-xs text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2">
                  {error}
                </p>
              ) : null}
            </div>

            <div className="p-4 border-t border-white/10 bg-white/5">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder="Ask me anything…"
                  disabled={loading}
                  className="w-full bg-black/40 border border-white/10 rounded-full pl-4 pr-12 py-3 text-sm text-white focus:outline-none focus:ring-1 focus:ring-primary disabled:opacity-50"
                />
                <button
                  type="button"
                  onClick={send}
                  disabled={loading || !input.trim()}
                  className="absolute right-2 p-2 bg-primary rounded-full text-white hover:bg-primary/90 transition-colors disabled:opacity-40"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-gradient-to-tr from-primary to-secondary rounded-full flex items-center justify-center shadow-lg shadow-primary/30 z-50 neon-border"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageSquare className="w-6 h-6 text-white" />
        )}
      </motion.button>
    </>
  );
}
