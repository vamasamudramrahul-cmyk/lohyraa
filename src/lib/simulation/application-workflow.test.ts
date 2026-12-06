import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { shortlistRequirementApplication } from "./application-workflow";

const requirementId = "REQ-002";
const applicationId = "APP-WORKFLOW-TEST-001";
const testState = {
  ...initialState,
  requirements: initialState.requirements.map(item => item.id === requirementId ? { ...item, status: "Open" as const } : item),
  applications: [{ id: applicationId, requirementId, providerId: "provider_demo_01", providerName: "Ananya Rao", message: "I can support the requested lessons.", status: "Submitted" as const }],
};

describe("requirement application shortlisting", () => {
  it("shortlists an application without creating a booking or closing the requirement", () => {
    const after = shortlistRequirementApplication(testState, applicationId, "hirer_demo_02");
    expect(after.applications.find(item => item.id === applicationId)?.status).toBe("Shortlisted");
    expect(after.requirements.find(item => item.id === requirementId)?.status).toBe("Open");
    expect(after.bookings).toEqual(testState.bookings);
    expect(after.notices[0]).toMatchObject({ recipientId: "provider_demo_01", title: "Application shortlisted", read: false });
    expect(after.activity[0]).toMatchObject({ kind: "Application shortlisted", relatedId: applicationId });
  });

  it("does not allow a different hirer to shortlist another hirer's application", () => {
    const after = shortlistRequirementApplication(testState, applicationId, "hirer_demo_01");
    expect(after).toBe(testState);
  });

  it("does not change a declined application", () => {
    const state = { ...testState, applications: testState.applications.map(item => ({ ...item, status: "Declined" as const })) };
    expect(shortlistRequirementApplication(state, applicationId, "hirer_demo_02")).toBe(state);
  });

  it("does not shortlist applications for a closed requirement", () => {
    const state = { ...testState, requirements: testState.requirements.map(item => item.id === requirementId ? { ...item, status: "Closed" as const } : item) };
    expect(shortlistRequirementApplication(state, applicationId, "hirer_demo_02")).toBe(state);
  });
});
