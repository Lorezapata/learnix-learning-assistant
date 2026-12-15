import { describe, expect, it } from "vitest";
import { ERROR_TRIGGER, findDemoAnswer } from "./demo-responses";

describe("demo responses", () => {
  it("does not answer general programming questions outside the tutor scope", () => expect(findDemoAnswer("What is HTML?").id).toBe("fallback-es"));
  it("never invents sources for unknown topics", () => expect(findDemoAnswer("tell me about medieval poetry").sources).toHaveLength(0));
  it("triggers error state on demand", () => expect(ERROR_TRIGGER.test("simulate error")).toBe(true));
});
