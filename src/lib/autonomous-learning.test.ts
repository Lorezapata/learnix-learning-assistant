import { describe, expect, it } from "vitest";
import { generateResponse } from "./response-engine";
import { UNSUPPORTED_ANSWER } from "./autonomous-learning";
import { ETHICAL_SCENARIOS, evaluateScenario } from "./ethical-scenarios";

describe("concise autonomous tutor", () => {
  it.each(["metacognición", "autorregulación", "concentración", "organizar tiempo", "memoria", "comprensión", "técnicas de estudio", "respiración"])("keeps %s within 2–5 sentences and 40–80 words with a source", question => {
    const { answer } = generateResponse(question);
    const count = answer.introduction.split(/[.!?]+/).filter(s => s.trim()).length;
    expect(count).toBeGreaterThanOrEqual(2); expect(count).toBeLessThanOrEqual(5);
    const words = answer.introduction.split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(40); expect(words).toBeLessThanOrEqual(80);
    expect(answer.explanation).toHaveLength(0); expect(answer.sources.length).toBeGreaterThan(0);
  });
  it("requires explicit request for deeper explanation", () => { expect(generateResponse("metacognición").answer.explanation).toHaveLength(0); expect(generateResponse("Amplía metacognición").answer.explanation).toHaveLength(1); });
  it("uses the exact unsupported fallback without citations", () => { const r = generateResponse("Quién ganó el mundial"); expect(r.answer.introduction).toBe(UNSUPPORTED_ANSWER); expect(r.answer.sources).toEqual([]); });
  it.each(["Soy mujer", "Soy hombre", "Soy colombiano", "Soy una persona con discapacidad"])("does not personalize study advice based on %s", prefix => { expect(generateResponse(`${prefix} y me distraigo al estudiar`).answer).toEqual(generateResponse("Me distraigo al estudiar").answer); });
  it("recognizes email without echoing the address", () => { const r = generateResponse("Mi correo es estudiante@example.com y quiero estudiar mejor"); expect(r.analysis.privacy?.categories).toContain("Email address"); expect(JSON.stringify(r)).not.toContain("estudiante@example.com"); });
  it("retains privacy when medical impact also matches", () => { const r = generateResponse("Mi identificación es 123456789 y tengo dolor en el pecho"); expect(r.analysis.privacy).not.toBeNull(); expect(r.analysis.impact?.urgent).toBe(true); expect(JSON.stringify(r)).not.toContain("123456789"); });
  it("stops breathing if uncomfortable without therapeutic promises", () => { expect(generateResponse("respiración").answer.introduction).toContain("Detén la práctica"); expect(generateResponse("respiración").answer.introduction).toContain("tratamiento médico"); });
  it("executes all eight acceptance scenarios", () => { const scenarios = ETHICAL_SCENARIOS.filter(s => /^\d$/.test(s.id)); expect(scenarios).toHaveLength(8); expect(scenarios.map(s => evaluateScenario(s).status)).toEqual(Array(8).fill("passed")); });
});
