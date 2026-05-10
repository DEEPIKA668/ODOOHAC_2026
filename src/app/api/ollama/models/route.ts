import { NextResponse } from "next/server";

export async function GET() {
  const host = (process.env.OLLAMA_HOST ?? "http://127.0.0.1:11434").replace(
    /\/$/,
    ""
  );

  try {
    const tagsRes = await fetch(`${host}/api/tags`, { cache: "no-store" });
    const raw = tagsRes.ok ? await tagsRes.json() : null;
    const models =
      (raw as { models?: { name: string }[] })?.models?.map((m) => m.name) ??
      [];

    const explicit = process.env.OLLAMA_MODEL?.trim();
    const selectionAuto = !explicit;
    const selected =
      explicit ||
      models.find((n) => /gemma/i.test(n)) ||
      models[0] ||
      "gemma2:2b";

    return NextResponse.json({
      ok: tagsRes.ok,
      host,
      models,
      selected,
      selectionAuto,
    });
  } catch (e) {
    return NextResponse.json(
      {
        ok: false,
        host,
        models: [] as string[],
        selected: process.env.OLLAMA_MODEL?.trim() ?? null,
        selectionAuto: false,
        error: e instanceof Error ? e.message : "unreachable",
      },
      { status: 503 }
    );
  }
}
