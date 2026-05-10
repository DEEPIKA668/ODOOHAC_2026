import { NextResponse } from "next/server";
import { resolveOllamaModelTag } from "@/lib/ollama-model";
import { ollamaRespond } from "@/lib/ollama";

type ChatMessage = { role: "user" | "assistant" | "system"; content: string };

export async function POST(request: Request) {
  let body: { messages?: ChatMessage[] };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const messages = (body.messages ?? []).filter(
    (m): m is ChatMessage =>
      m.role === "user" || m.role === "assistant"
  );
  if (!messages.length) {
    return NextResponse.json({ error: "messages required" }, { status: 400 });
  }

  const host = (process.env.OLLAMA_HOST ?? "http://127.0.0.1:11434").replace(
    /\/$/,
    ""
  );
  const { model } = await resolveOllamaModelTag(host);

  const system: ChatMessage = {
    role: "system",
    content:
      "You are Traveloop AI, a concise, friendly travel operating assistant. " +
      "Give short, actionable answers about itineraries, weather pivots, budgets, food, and safety. " +
      "If unsure, say what you need (dates, city, budget). Under 120 words unless asked for detail.",
  };

  try {
    const { content, usedEndpoint } = await ollamaRespond({
      host,
      model,
      messages: [system, ...messages],
      timeoutMs: 45000,
    });

    return NextResponse.json({
      role: "assistant" as const,
      content: content || "(empty response — check model output)",
      model,
      modelAuto: !process.env.OLLAMA_MODEL?.trim(),
      endpoint: usedEndpoint,
    });
  } catch (e) {
    return NextResponse.json(
      {
        error: "Could not reach Ollama",
        detail: e instanceof Error ? e.message : "Unknown error",
        hint: `Expected Ollama at ${host}. Start Ollama or set OLLAMA_HOST.`,
      },
      { status: 503 }
    );
  }
}
