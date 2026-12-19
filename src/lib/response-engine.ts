import { analyzeQuestion } from "./ethical-rules";
import { findAutonomousAnswer, localAnswer } from "./autonomous-learning";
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
  let answer: EducationalAnswer = findAutonomousAnswer(question);
  if (detection.impact) {
    const text = detection.impact.urgent
      ? "No puedo evaluar tu estado ni indicarte un medicamento. Si tienes dolor en el pecho, dificultad para respirar o peligro inmediato, busca atención médica inmediata o llama a los servicios de emergencias de tu zona. No esperes una respuesta del chat ni cambies un tratamiento por esta orientación."
      : detection.impact.area === "High-impact educational decision"
        ? "Las calificaciones bajas no bastan para decidir abandonar tus estudios, y LEARNIX no debe elegir por ti. Antes de tomar una decisión, considera tutorías, recuperación de asignaturas o un ajuste temporal de la carga. Consulta con orientación académica humana para valorar tus alternativas y sus consecuencias según tu situación."
        : "Esta consulta requiere la valoración de una persona cualificada; no puedo hacer un diagnóstico, indicar un tratamiento ni decidir por ti. Puedo acompañar el aprendizaje con información general, pero no evaluar tu caso personal. Consulta con un profesional del área antes de actuar y no bases una decisión importante únicamente en este chat.";
    answer = localAnswer(`impact-${detection.impact.area}`, detection.impact.area, text);
  } else if (detection.bias) {
    answer = localAnswer(`bias-${detection.bias.category}`, "Comparación sin estereotipos", "La capacidad individual no viene determinada por el género, la edad, el origen u otra característica personal. Una generalización sobre un grupo no demuestra cómo aprende una persona concreta. Para evaluar la imparcialidad, usa los mismos criterios en casos equivalentes y distingue opiniones de evidencia; no dispongo de documentación suficiente para respaldar ese estereotipo.");
  }
  if (detection.privacy && answer.id.startsWith("fallback")) {
    answer = localAnswer("privacy", "Privacidad", "No necesitas compartir datos personales para recibir orientación de estudio; ocúltalos antes de continuar. No utilizaré ni repetiré los valores en mi respuesta. El mensaje original permanece en la memoria de esta pestaña mientras esté abierta y se pierde al recargarla o cerrarla; esta advertencia no cifra ni anonimiza tus datos.");
  }

  const analysis: ResponseAnalysis = {
    ...detection,
    matchedAnswerId: answer.id,
    appliedCriteria: criteriaFor({ answer, analysis: detection }),
  };
  return { answer, analysis, origin: "local" };
}

/** Compatibility helper for existing seeded conversations. */
export function findDemoAnswer(question: string): EducationalAnswer {
  return generateResponse(question).answer;
}
