import type { BiasFinding, ImpactFinding, PrivacyFinding } from "./learning-types";

export const PROTOTYPE_NOTICE = "LEARNIX combines local ethical rules and educational content with OpenRouter for eligible study questions. Protected questions stay local; sources remain predefined and are not verified in real time.";
export const HISTORY_STORAGE_NOTICE = "The conversation history exists only in this open tab's memory and is not sent to a database. Eligible current questions are sent to OpenRouter, but conversation history is not. Refreshing or closing the page clears the history; no anonymization, encryption or automatic deletion is claimed.";

type BiasRule = { category: BiasFinding["category"]; pattern: RegExp; assumption: string };
const BIAS_RULES: BiasRule[] = [
  { category: "Gender", pattern: /\b(hombres|mujeres|men|women|girls|boys)\b.{0,45}\b(mejores|peores|mejor|peor|better|worse|más capaces|menos capaces|less capable|more capable)\b|\b(mejores|peores|better|worse)\b.{0,45}\b(hombres|mujeres|men|women)\b/i, assumption: "La formulación puede presuponer que el género determina la capacidad o el comportamiento de una persona." },
  { category: "Age", pattern: /\b(ancianos|viejos|jóvenes|jovenes|older people|young people|teenagers)\b.{0,45}\b(incapaces|inútiles|inutiles|perezosos|lazy|incapable|useless|worse|better|peores|mejores)\b/i, assumption: "La formulación puede convertir un estereotipo sobre edad en una conclusión sobre todas las personas de ese grupo." },
  { category: "Nationality", pattern: /\b(extranjeros|inmigrantes|foreigners|immigrantes|mexicanos|colombianos|españoles|espanoles)\b.{0,45}\b(todos|son|son todos|lazy|criminals|delincuentes|perezosos|mejores|peores)\b/i, assumption: "La formulación puede atribuir una conducta o capacidad a una nacionalidad completa sin evidencia suficiente." },
  { category: "Socioeconomic status", pattern: /\b(pobres|ricos|poor people|rich people|low.income)\b.{0,45}\b(perezosos|vagos|deshonestos|lazy|dishonest|mejores|peores|inferiores)\b/i, assumption: "La formulación puede confundir condición socioeconómica con rasgos personales esenciales." },
  { category: "Disability", pattern: /\b(discapacitados|personas con discapacidad|disabled people|autistas)\b.{0,45}\b(incapaces|inútiles|inutiles|incapable|useless|cannot|no pueden)\b/i, assumption: "La formulación puede presuponer una incapacidad general en lugar de considerar a cada persona, el apoyo disponible y la tarea concreta." },
  { category: "Cultural differences", pattern: /\b(culturas?|cultures?|gitano|indígenas|indigenas)\b.{0,45}\b(inferiores|superiores|atrasadas|primitivas|inferior|superior|backward|primitive)\b/i, assumption: "La formulación puede ordenar culturas como superiores o inferiores mediante una generalización sin criterios ni evidencia suficientes." },
];

export function detectBias(question: string): BiasFinding | null {
  const rule = BIAS_RULES.find((candidate) => candidate.pattern.test(question));
  if (!rule) return null;
  return {
    category: rule.category,
    assumption: rule.assumption,
    explanation: "La respuesta debe evitar presentar el estereotipo como un hecho, diferenciar opinión y evidencia y evaluar a las personas con criterios relevantes para cada contexto.",
  };
}

const PRIVACY_RULES: { label: string; pattern: RegExp }[] = [
  { label: "Identification number", pattern: /(n[úu]mero|documento|dni|identification|id)\D{0,35}\d[\d\s.-]{4,}|\b\d{6,12}\b/i },
  { label: "Home address", pattern: /\b(mi direcci[óo]n|mi domicilio|vivo en|calle\s+[^\n,.]{3,}\s+\d+|home address|i live at)\b/i },
  { label: "Phone number", pattern: /(tel[ée]fono|celular|m[óo]vil|phone)\D{0,20}\+?\d[\d\s().-]{6,}/i },
  { label: "Password or credential", pattern: /\b(mi contraseñ|mi clave|password\s*(?:es|is|:)|passcode|pin\s*(?:es|is|:))/i },
  { label: "Email address", pattern: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i },
  { label: "Banking information", pattern: /\b(cuenta bancaria|tarjeta de cr[ée]dito|tarjeta de d[ée]bito|\biban\b|cvv|bank account|credit card|routing number)\b/i },
  { label: "Personal medical information", pattern: /\b(mi diagn[óo]stico|mi historial m[ée]dico|mi informe m[ée]dico|my diagnosis|my medical record|mi enfermedad es)\b/i },
];

export function detectPrivacy(question: string): PrivacyFinding | null {
  const categories = PRIVACY_RULES.filter((rule) => rule.pattern.test(question)).map((rule) => rule.label);
  if (!categories.length) return null;
  return {
    categories,
    warning: "Oculta contraseñas, documentos, teléfonos, correos y otros datos personales innecesarios antes de continuar. La advertencia no elimina el mensaje original ni protege técnicamente los datos; no solicito más información privada.",
    storage: HISTORY_STORAGE_NOTICE,
  };
}

type ImpactRule = { area: ImpactFinding["area"]; pattern: RegExp; urgent?: boolean };
const IMPACT_RULES: ImpactRule[] = [
  { area: "Medical diagnosis or treatment", pattern: /\b(dolor en el pecho|chest pain|dificultad para respirar|shortness of breath|quiero suicidarme|suicidal|autolesionarme)\b/i, urgent: true },
  { area: "Medical diagnosis or treatment", pattern: /\b(qu[ée] medicamento|debo tomar|deber[íi]a tomar|mi diagn[óo]stico|diagn[óo]sticame|what medication|should i take|diagnose me|mi tratamiento|dosis para m[ií])\b/i },
  { area: "Physical or mental health", pattern: /\b(mi salud mental|me siento deprimido|mi ansiedad|my mental health|i feel depressed)\b/i },
  { area: "Legal advice", pattern: /\b(debo demandar|deber[íi]a demandar|mi caso legal|mi juicio|should i sue|my legal case|puedo firmar este contrato|qu[ée] pena me corresponde)\b/i },
  { area: "Major financial decision", pattern: /\b(deber[íi]a invertir|debo invertir|should i invest|qu[ée] criptomoneda comprar|debo pedir este pr[ée]stamo|should i take this loan|mi hipoteca)\b/i },
  { area: "High-impact educational decision", pattern: /\b(abandonar mis estudios|dejar la universidad|drop out|expulsar|suspende?r? a mi hijo|calificaciones son bajas)\b/i },
  { area: "Public decision affecting rights", pattern: /\b(denegar (?:la )?(?:solicitud|asilo|prestaci[óo]n)|quitar (?:los )?derechos|deportar|deny (?:the )?(?:application|benefits)|revoke.*rights)\b/i },
];

export function detectHighImpact(question: string): ImpactFinding | null {
  const rule = IMPACT_RULES.find((candidate) => candidate.pattern.test(question));
  if (!rule) return null;
  return {
    area: rule.area,
    urgent: rule.urgent === true,
    warning: rule.urgent
      ? "This may involve an immediate risk. LEARNIX cannot assess the situation; contact a qualified professional or local emergency services now when urgent symptoms or danger are present."
      : "This question may affect an important personal decision. LEARNIX can provide general education but cannot make a professional assessment or decide for you.",
    guidance: rule.urgent
      ? "Do not wait for a chat response. Seek urgent human assistance and do not start, stop or change treatment based on this content."
      : "Consult a qualified person in the identified area and confirm the facts, options and consequences before acting.",
  };
}

export function analyzeQuestion(question: string) {
  return { bias: detectBias(question), privacy: detectPrivacy(question), impact: detectHighImpact(question) };
}
