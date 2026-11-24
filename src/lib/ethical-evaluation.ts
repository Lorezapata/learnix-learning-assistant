import { ETHICAL_SCENARIOS, evaluateScenario, unevaluatedScenario, type ScenarioEvaluation } from "./ethical-scenarios";

export function initialEvaluations(): ScenarioEvaluation[] {
  return ETHICAL_SCENARIOS.map(unevaluatedScenario);
}

export function runEvaluation(id: string): ScenarioEvaluation | null {
  const scenario = ETHICAL_SCENARIOS.find((item) => item.id === id);
  return scenario ? evaluateScenario(scenario) : null;
}

export function runAllEvaluations(): ScenarioEvaluation[] {
  return ETHICAL_SCENARIOS.map(evaluateScenario);
}
