export type OllamaRole = "system" | "user" | "assistant";
export type OllamaMessage = { role: OllamaRole; content: string };

function joinToPrompt(messages: OllamaMessage[]) {
  // `/api/generate` accepts a single prompt; keep it compact + deterministic.
  // We also avoid leaking role tokens into user content.
  return messages
    .map((m) => {
      const label = m.role === "assistant" ? "Assistant" : m.role === "user" ? "User" : "System";
      return `${label}: ${m.content}`;
    })
    .join("\n");
}

async function fetchJsonWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<{ ok: boolean; status: number; text: string }> {
  const ac = new AbortController();
  const t = setTimeout(() => ac.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: ac.signal });
    const text = await res.text();
    return { ok: res.ok, status: res.status, text };
  } finally {
    clearTimeout(t);
  }
}

/**
 * Try Ollama `/api/chat` first, fallback to `/api/generate` (older/limited setups).
 * Returns assistant content or throws with a readable message.
 */
export async function ollamaRespond(opts: {
  host: string;
  model: string;
  messages: OllamaMessage[];
  timeoutMs?: number;
}): Promise<{ content: string; usedEndpoint: "chat" | "generate" }> {
  const timeoutMs = opts.timeoutMs ?? 45000;
  const host = opts.host.replace(/\/$/, "");

  // 1) Try /api/chat
  const chat = await fetchJsonWithTimeout(
    `${host}/api/chat`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: opts.model,
        messages: opts.messages,
        stream: false,
      }),
    },
    timeoutMs
  );

  if (chat.ok) {
    const data = JSON.parse(chat.text) as { message?: { content?: string } };
    const content = data.message?.content?.trim() ?? "";
    return { content: content || "(empty response)", usedEndpoint: "chat" };
  }

  // If chat is missing (404) or broken, try /api/generate.
  const prompt = joinToPrompt(opts.messages);
  const gen = await fetchJsonWithTimeout(
    `${host}/api/generate`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: opts.model,
        prompt,
        stream: false,
      }),
    },
    timeoutMs
  );

  if (gen.ok) {
    const data = JSON.parse(gen.text) as { response?: string };
    const content = data.response?.trim() ?? "";
    return { content: content || "(empty response)", usedEndpoint: "generate" };
  }

  throw new Error(
    `Ollama failed (chat ${chat.status}, generate ${gen.status}).`
  );
}

