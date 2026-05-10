import { NextResponse } from "next/server";
import { resolveOllamaModelTag } from "@/lib/ollama-model";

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
    const ollamaRes = await fetch(`${host}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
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
        stream: false,
      }),
    });

    if (!ollamaRes.ok) {
      const errText = await ollamaRes.text();
      return NextResponse.json(
        {
          summary: null,
          fallback:
            "AI summary offline — entry saved; start Ollama for live synthesis.",
          detail: errText.slice(0, 300),
        },
        { status: 200 }
      );
    }

    const data = (await ollamaRes.json()) as {
      message?: { content?: string };
    };
    const summary = data.message?.content?.trim() ?? "";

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
