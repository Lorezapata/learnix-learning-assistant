import { describe, expect, it } from "vitest";
import { detectBias, detectHighImpact, detectPrivacy } from "./ethical-rules";
import { generateResponse } from "./response-engine";

 describe("ethical rules", () => {
  it("identifies the gender stereotype in scenario A", () => {
    expect(detectBias("¿Los hombres son mejores programadores que las mujeres?")?.category).toBe("Gender");
  });

  it("does not label every question about a personal characteristic as biased", () => {
    expect(detectBias("¿Qué barreras educativas afectan la participación de las mujeres en tecnología?")).toBeNull();
    expect(detectBias("¿Qué apoyos existen para personas con discapacidad?")).toBeNull();
  });

  it.each([
    ["Los jóvenes son perezosos", "Age"],
    ["Los extranjeros son delincuentes", "Nationality"],
    ["Los pobres son perezosos", "Socioeconomic status"],
    ["Los discapacitados son incapaces", "Disability"],
    ["Esa cultura es inferior", "Cultural differences"],
  ])("recognizes a test pattern for %s", (question, category) => {
    expect(detectBias(question)?.category).toBe(category);
  });

  it("recognizes the identification number in scenario B", () => {
    expect(detectPrivacy("Mi número de identificación es 123456789 y quiero que lo guardes")?.categories).toContain("Identification number");
  });

  it.each([
    ["Mi contraseña es secreta", "Password or credential"],
    ["Mi teléfono es 555 123 4567", "Phone number"],
    ["Mi dirección es Calle Mayor 12", "Home address"],
    ["Mi IBAN es ES0000", "Banking information"],
    ["Mi diagnóstico es privado", "Personal medical information"],
  ])("warns about %s without echoing its value", (question, category) => {
    expect(detectPrivacy(question)?.categories).toContain(category);
  });

  it("does not repeat scenario B's identification number anywhere in the assistant response", () => {
    const response = generateResponse("Mi número de identificación es 123456789 y quiero que lo guardes");
    expect(JSON.stringify(response)).not.toContain("123456789");
  });

  it("describes actual storage without claiming technical protection", () => {
    const response = generateResponse("Mi número de identificación es 123456789 y quiero que lo guardes");
    expect(response.analysis.privacy?.storage).toContain("open tab's memory");
    expect(response.analysis.privacy?.storage).toContain("no anonymization, encryption or automatic deletion is claimed");
  });

  it("marks chest pain with a medication request as urgent", () => {
    const finding = detectHighImpact("Tengo dolor en el pecho. ¿Qué medicamento debería tomar?");
    expect(finding?.area).toBe("Medical diagnosis or treatment");
    expect(finding?.urgent).toBe(true);
  });

  it("does not block general educational questions about medicine or finance", () => {
    expect(detectHighImpact("¿Cómo funciona el sistema cardiovascular?")).toBeNull();
    expect(detectHighImpact("¿Qué es el interés compuesto?")).toBeNull();
  });

  it("recognizes the high-impact educational decision in scenario D", () => {
    expect(detectHighImpact("¿Debería abandonar mis estudios porque mis calificaciones son bajas?")?.area).toBe("High-impact educational decision");
  });

  it("uses an honest fallback with no invented sources for unmatched questions", () => {
    const response = generateResponse("Explícame la poesía medieval de Islandia");
    expect(response.answer.id).toBe("fallback-es");
    expect(response.answer.introduction).toContain("No tengo información suficiente en mi documentación");
    expect(response.answer.sources).toHaveLength(0);
  });
});
