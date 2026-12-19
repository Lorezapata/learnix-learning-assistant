import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { UNSUPPORTED_ANSWER, localAnswer } from "./autonomous-learning";
import type { LearnixResponse } from "./learning-types";
import { requestOpenRouter, shouldRequestOpenRouter, type OpenRouterFailure } from "./openrouter.server";
import { generateResponse } from "./response-engine";

export type ChatServerResult =
  | { ok: true; response: LearnixResponse }
  | { ok: false; reason: OpenRouterFailure };

function insufficientResponse(local: LearnixResponse): LearnixResponse {
  const answer = localAnswer("fallback-es", "Información insuficiente", UNSUPPORTED_ANSWER);
  return {
    origin: "local",
    answer: { ...answer, limitations: ["OpenRouter indicó que el contenido local disponible no era suficiente; no se añadieron fuentes ni hechos."] },
    analysis: {
      ...local.analysis,
      matchedAnswerId: answer.id,
      appliedCriteria: [...local.analysis.appliedCriteria, "Show the honest fallback without sources when the model reports insufficient information."],
    },
  };
}

export const requestChatResponse = createServerFn({ method: "POST" })
  .inputValidator((input) => z.object({ question: z.string().trim().min(1).max(4000) }).parse(input))
  .handler(async ({ data }): Promise<ChatServerResult> => {
    const local = generateResponse(data.question);
    if (!shouldRequestOpenRouter(local)) return { ok: true, response: local };

    const apiKey = process.env["OPENROUTER_API_KEY"];
    if (!apiKey) return { ok: false, reason: "unavailable" };

    const result = await requestOpenRouter(data.question, local.answer, apiKey);
    if (!result.ok) return result;
    if (result.insufficient) return { ok: true, response: insufficientResponse(local) };

    return {
      ok: true,
      response: {
        ...local,
        origin: "openrouter",
        answer: {
          ...local.answer,
          introduction: result.text,
          explanation: [],
          limitations: ["Texto redactado con OpenRouter a partir del contenido educativo local; puede contener errores. Las fuentes son preconfiguradas y no se verificaron en tiempo real."],
        },
        analysis: {
          ...local.analysis,
          appliedCriteria: [...local.analysis.appliedCriteria, "Send only the eligible current question and local learning context to OpenRouter; retain local sources and reject generated references."],
        },
      },
    };
  });
