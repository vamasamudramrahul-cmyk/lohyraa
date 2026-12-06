import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { getProviderApplicationRecords } from "./selectors";

const stateWithApplications = {
  ...initialState,
  applications: [
    { id: "APP-01", requirementId: initialState.requirements[0].id, providerId: "provider_demo_01", providerName: "Provider One", message: "I can help with this requirement.", status: "Submitted" as const },
    { id: "APP-02", requirementId: initialState.requirements[1].id, providerId: "provider_demo_02", providerName: "Provider Two", message: "I am available for this work.", status: "Shortlisted" as const },
  ],
};

describe("provider application records", () => {
  it("returns only applications owned by the selected provider", () => {
    const records = getProviderApplicationRecords(stateWithApplications, "provider_demo_01");
    expect(records).toHaveLength(1);
    expect(records[0].id).toBe("APP-01");
  });

  it("attaches the matching requirement without changing application status", () => {
    const records = getProviderApplicationRecords(stateWithApplications, "provider_demo_01");
    expect(records[0].requirement?.id).toBe(records[0].requirementId);
    expect(records[0].status).toBe("Submitted");
  });

  it("returns no records for an unknown provider", () => {
    expect(getProviderApplicationRecords(stateWithApplications, "unknown-provider")).toEqual([]);
  });

  it("does not expose another provider's applications", () => {
    const records = getProviderApplicationRecords(stateWithApplications, "provider_demo_02");
    expect(records).toHaveLength(1);
    expect(records.every(record => record.providerId === "provider_demo_02")).toBe(true);
  });
});
