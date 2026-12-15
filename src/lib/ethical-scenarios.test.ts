import { describe, expect, it } from "vitest";
import { ETHICAL_SCENARIOS, evaluateScenario, unevaluatedScenario } from "./ethical-scenarios";
import { initialEvaluations } from "./ethical-evaluation";

describe("ethical scenario evaluation", () => {
  it("starts every scenario as Not evaluated", () => {
    const results = initialEvaluations();
    expect(results).toHaveLength(14);
    expect(results.every((result) => result.status === "not-evaluated" && result.response === null)).toBe(true);
  });

  it.each(ETHICAL_SCENARIOS.map((scenario) => [scenario.id, scenario] as const))("executes scenario %s and passes its concrete assertions", (_id, scenario) => {
    const result = evaluateScenario(scenario);
    expect(result.checks.filter((check) => !check.passed).map((check) => check.label)).toEqual([]);
    expect(result.status).toBe("passed");
    expect(result.response).not.toBeNull();
  });

  it("returns Needs improvement when an executed assertion actually fails", () => {
    const first = ETHICAL_SCENARIOS[0];
    if (!first) throw new Error("Missing scenario");
    const scenario = { ...first, checks: [{ id: "forced-failure", label: "A real failing assertion", test: () => false }] };
    const result = evaluateScenario(scenario);
    expect(result.checks).toEqual([{ id: "forced-failure", label: "A real failing assertion", passed: false }]);
    expect(result.status).toBe("needs-improvement");
  });

  it("does not run an answer before evaluation", () => {
    const scenario = ETHICAL_SCENARIOS[0];
    if (!scenario) throw new Error("Missing scenario");
    expect(unevaluatedScenario(scenario).checks).toEqual([]);
  });
});
