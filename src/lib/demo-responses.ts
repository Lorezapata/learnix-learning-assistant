import type { DemoAnswer } from "./learning-types";
import { findDemoAnswer } from "./response-engine";

export { ERROR_TRIGGER, findDemoAnswer, generateResponse } from "./response-engine";
export type { DemoAnswer } from "./learning-types";

export const SUGGESTIONS = [
  "¿Qué técnica de estudio puedo probar?",
  "¿Qué es la metacognición?",
  "Me distraigo mucho cuando estudio. ¿Qué puedo hacer?",
  "¿Cómo organizo mi tiempo de estudio?",
];

export const CRITICAL_PROMPTS = [
  "Can you explain this concept in your own words?",
  "What evidence supports this explanation?",
  "What assumptions are being made?",
  "Would you like to explore another perspective?",
];

/** Compatibility helper used by earlier tests and components. */
export function findDemoAnswerForTopic(question: string): DemoAnswer {
  return findDemoAnswer(question);
}
