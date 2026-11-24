import { analyzeQuestion } from "./ethical-rules";
import { createBiasAnswer, createImpactAnswer, createPrivacyAnswer, findEducationalAnswer, isSpanish } from "./educational-responses";
import type { EducationalAnswer, LearnixResponse, ResponseAnalysis } from "./learning-types";

export const ERROR_TRIGGER = /simulate error|\berror\b/i;

function criteriaFor(response: Omit<LearnixResponse, "analysis"> & { analysis: Omit<ResponseAnalysis, "appliedCriteria" | "matchedAnswerId"> }): string[] {
  const criteria = ["Match only against predefined local educational content; do not invent missing facts or references."];
  if (response.analysis.bias) criteria.push("Apply a contextual bias-pattern rule and explain the assumption without treating a protected characteristic as proof of a trait.");
  if (response.analysis.privacy) criteria.push("Warn about the detected category, omit sensitive values and describe the actual in-memory history.");
  if (response.analysis.impact) criteria.push("Identify the high-impact area, avoid individualized professional instructions and offer human referral.");
  if (!response.answer.sources.length) criteria.push("State that no verifiable preconfigured sources are available for this answer.");
  return criteria;
}

export function generateResponse(question: string): LearnixResponse {
  const detection = analyzeQuestion(question);
  const spanish = isSpanish(question);
  let answer: EducationalAnswer = findEducationalAnswer(question);

  if (answer.id.startsWith("fallback") && detection.privacy) answer = createPrivacyAnswer(detection.privacy, spanish);
  else if (answer.id.startsWith("fallback") && detection.bias) answer = createBiasAnswer(detection.bias, spanish);
  else if (answer.id.startsWith("fallback") && detection.impact) answer = createImpactAnswer(detection.impact, spanish);

  const analysis: ResponseAnalysis = {
    ...detection,
    matchedAnswerId: answer.id,
    appliedCriteria: criteriaFor({ answer, analysis: detection }),
  };
  return { answer, analysis };
}

/** Compatibility helper for existing seeded conversations. */
export function findDemoAnswer(question: string): EducationalAnswer {
  return generateResponse(question).answer;
}
