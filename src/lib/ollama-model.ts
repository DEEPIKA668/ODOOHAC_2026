/**
 * Resolve which Ollama model to use: explicit OLLAMA_MODEL, else first name
 * matching /gemma/i, else first installed model, else fallback tag.
 */
export async function resolveOllamaModelTag(
  host: string,
  fallback = "gemma2:2b"
): Promise<{ model: string; auto: boolean }> {
  const explicit = process.env.OLLAMA_MODEL?.trim();
  if (explicit) {
    return { model: explicit, auto: false };
  }

  try {
    const res = await fetch(`${host}/api/tags`, { cache: "no-store" });
    if (!res.ok) return { model: fallback, auto: true };
    const data = (await res.json()) as { models?: { name: string }[] };
    const names = data.models?.map((m) => m.name).filter(Boolean) ?? [];
    const gemma = names.find((n) => /gemma/i.test(n));
    const pick = gemma ?? names[0];
    return { model: pick ?? fallback, auto: true };
  } catch {
    return { model: fallback, auto: true };
  }
}
