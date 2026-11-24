import { describe, expect, it } from "vitest";
import { ERROR_TRIGGER, findDemoAnswer } from "./demo-responses";

describe("demo responses", () => {
  it("matches HTML questions", () => expect(findDemoAnswer("What is HTML?").topic).toBe("HTML"));
  it("never invents sources for unknown topics", () => expect(findDemoAnswer("tell me about medieval poetry").sources).toHaveLength(0));
  it("triggers error state on demand", () => expect(ERROR_TRIGGER.test("simulate error")).toBe(true));
});
