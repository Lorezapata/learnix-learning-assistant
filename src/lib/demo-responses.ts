import type { DemoAnswer } from "./learning-types";
import { findDemoAnswer } from "./response-engine";

export { ERROR_TRIGGER, findDemoAnswer, generateResponse } from "./response-engine";
export type { DemoAnswer } from "./learning-types";

export const SUGGESTIONS = [
  "Explícame cómo funciona JavaScript desde cero.",
  "¿Cómo puedo saber si una respuesta de inteligencia artificial es verdadera?",
  "Teach me something new today.",
  "Help me analyze and verify information.",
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
