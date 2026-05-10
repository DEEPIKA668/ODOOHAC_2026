/**
 * Resolve which Ollama model to use: explicit OLLAMA_MODEL, else first name
 * matching /gemma/i, else first installed model, else fallback tag.
 *
 * We prefer the smallest Gemma model when multiple exist (to avoid OOM).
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
    const data = (await res.json()) as {
      models?: Array<{ name: string; size?: number; details?: { parameter_size?: string } }>;
    };
    const models = data.models?.filter((m) => !!m.name) ?? [];

    const gemmas = models.filter((m) => /gemma/i.test(m.name));
    const bySizeAsc = (a: { size?: number }, b: { size?: number }) =>
      (a.size ?? Number.MAX_SAFE_INTEGER) - (b.size ?? Number.MAX_SAFE_INTEGER);
    const pickGemma = gemmas.sort(bySizeAsc)[0]?.name;
    const pickAny = models.sort(bySizeAsc)[0]?.name;

    const pick = pickGemma ?? pickAny;
    return { model: pick ?? fallback, auto: true };
  } catch {
    return { model: fallback, auto: true };
  }
}
