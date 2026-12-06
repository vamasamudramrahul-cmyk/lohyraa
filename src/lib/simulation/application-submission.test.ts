import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { validateApplicationSubmission } from "./application-workflow";

const requirementId = "REQ-002";
const providerId = "provider_demo_01";
const openState = {
  ...initialState,
  requirements: initialState.requirements.map(item => item.id === requirementId ? { ...item, status: "Open" as const } : item),
};

describe("Provider application submission validation", () => {
  it("accepts a valid message for an open requirement", () => {
    expect(validateApplicationSubmission(openState, requirementId, providerId, "I can provide the requested service." )).toBeNull();
  });

  it("rejects missing or non-open requirements", () => {
    expect(validateApplicationSubmission(openState, "REQ-MISSING", providerId, "A sufficiently long message")).toBe("requirement-unavailable");
    const closed = { ...openState, requirements: openState.requirements.map(item => item.id === requirementId ? { ...item, status: "Closed" as const } : item) };
    expect(validateApplicationSubmission(closed, requirementId, providerId, "A sufficiently long message")).toBe("requirement-unavailable");
  });

  it("rejects duplicate applications", () => {
    const state = { ...openState, applications: [{ id: "APP-1", requirementId, providerId, providerName: "Demo Provider", message: "Previously submitted application", status: "Submitted" as const }] };
    expect(validateApplicationSubmission(state, requirementId, providerId, "A sufficiently long message")).toBe("already-applied");
  });

  it("rejects messages shorter than ten trimmed characters", () => {
    expect(validateApplicationSubmission(openState, requirementId, providerId, "  short  ")).toBe("message-too-short");
  });
});
