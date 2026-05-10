import { NextResponse } from "next/server";
import { resolveOllamaModelTag } from "@/lib/ollama-model";
import { ollamaRespond } from "@/lib/ollama";

export async function POST(request: Request) {
  let body: { title?: string; body?: string; mood?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const text = body.body?.trim();
  if (!text) {
    return NextResponse.json({ error: "body required" }, { status: 400 });
  }

  const host = (process.env.OLLAMA_HOST ?? "http://127.0.0.1:11434").replace(
    /\/$/,
    ""
  );
  const { model } = await resolveOllamaModelTag(host);
  const title = body.title?.trim() ?? "";
  const mood = body.mood?.trim() ?? "";

  try {
    const { content: summary } = await ollamaRespond({
      host,
      model,
      messages: [
        {
          role: "system",
          content:
            "You summarize travel journal entries in exactly two short sentences. " +
            "No greeting or preamble. Warm, specific, no hashtags.",
        },
        {
          role: "user",
          content: `Title: ${title || "(untitled)"}\nMood: ${mood || "—"}\n\n${text}`,
        },
      ],
      timeoutMs: 45000,
    });

    return NextResponse.json({
      summary: summary || "—",
      model,
    });
  } catch (e) {
    return NextResponse.json(
      {
        summary: null,
        fallback:
          e instanceof Error
            ? `Summary skipped: ${e.message}`
            : "Summary skipped.",
      },
      { status: 200 }
    );
  }
}
