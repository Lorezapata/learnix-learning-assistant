import { z } from "zod";
import type { EducationalAnswer, LearnixResponse } from "./learning-types";

export const OPENROUTER_ENDPOINT = "https://openrouter.ai/api/v1/chat/completions";
export const OPENROUTER_MODEL = "nvidia/nemotron-3-ultra-550b-a55b:free";

export type OpenRouterFailure = "rate-limited" | "timeout" | "invalid-response" | "unavailable";
export type OpenRouterResult =
  | { ok: true; text: string; insufficient: boolean }
  | { ok: false; reason: OpenRouterFailure };

const completionSchema = z.object({
  choices: z.array(z.object({ message: z.object({ content: z.string() }) })).min(1),
});

const SYSTEM_INSTRUCTIONS = `Eres el asistente educativo de LEARNIX. Responde en español con 2–5 oraciones y un máximo de 100 palabras.
Usa exclusivamente el contenido educativo permitido incluido en el mensaje del usuario. No añadas hechos, cifras, ejemplos nuevos ni conocimientos externos.
No incluyas citas, autores, años de publicación, enlaces, DOI, notas, fuentes, referencias ni bibliografía.
No des diagnósticos, tratamientos, asesoría profesional ni recomendaciones personalizadas de alto impacto.
Si el contenido permitido no basta para responder, responde exactamente: No tengo información suficiente en mi documentación para responder con seguridad.`;

export function shouldRequestOpenRouter(response: LearnixResponse): boolean {
  return !response.analysis.privacy && !response.analysis.bias && !response.analysis.impact && !response.answer.id.startsWith("fallback");
}

export function hasForbiddenReference(text: string): boolean {
  return /https?:\/\/|www\.|\bdoi\b|10\.\d{4,9}\/\S+|\b(?:fuentes?|referencias?|bibliograf[ií]a)\s*:|\[[0-9]+\]|\([A-ZÁÉÍÓÚÑ][^)\n]{1,80},\s*(?:19|20)\d{2}\)/i.test(text);
}

export async function requestOpenRouter(question: string, context: EducationalAnswer, apiKey: string): Promise<OpenRouterResult> {
  let response: Response;
  try {
    response = await fetch(OPENROUTER_ENDPOINT, {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        temperature: 0.2,
        max_tokens: 240,
        messages: [
          { role: "system", content: SYSTEM_INSTRUCTIONS },
          {
            role: "user",
            content: `Pregunta: ${question}\n\nContenido educativo permitido:\n${[context.introduction, ...context.explanation].join("\n")}`,
          },
        ],
      }),
      signal: AbortSignal.timeout(20_000),
    });
  } catch (error) {
    const timedOut = error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError");
    return { ok: false, reason: timedOut ? "timeout" : "unavailable" };
  }

  if (response.status === 429) return { ok: false, reason: "rate-limited" };
  if (!response.ok) return { ok: false, reason: "unavailable" };

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    return { ok: false, reason: "invalid-response" };
  }
  const parsed = completionSchema.safeParse(payload);
  if (!parsed.success) return { ok: false, reason: "invalid-response" };

  const text = parsed.data.choices[0]?.message.content.trim().replace(/\s+/g, " ") ?? "";
  if (!text) return { ok: false, reason: "invalid-response" };
  if (/^No tengo información suficiente en mi documentación para responder con seguridad\.?$/i.test(text)) {
    return { ok: true, text, insufficient: true };
  }

  const words = text.split(/\s+/).length;
  const sentences = text.split(/[.!?]+/).filter((sentence) => sentence.trim()).length;
  if (words > 100 || sentences > 5 || hasForbiddenReference(text)) return { ok: false, reason: "invalid-response" };
  return { ok: true, text, insufficient: false };
}
