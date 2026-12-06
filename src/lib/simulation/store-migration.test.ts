import { describe, expect, it } from "vitest";
import { normalizeSimulationState } from "./store";
import { initialState } from "./seed";

describe("Hirer workbook seed migration", () => {
  it("migrates every legacy Draft requirement to Ready to Match (Open)", () => {
    const legacy = {
      ...initialState,
      requirements: initialState.requirements.map((item, index) => index < 2 ? { ...item, status: "Draft" as const } : item),
    };
    const migrated = normalizeSimulationState(legacy);
    expect(migrated.requirements.slice(0, 2).every(item => item.status === "Open")).toBe(true);
    expect(migrated.requirements.some(item => item.status === "Draft")).toBe(false);
  });

  it("replaces legacy provider workbook profiles with the current Provider Workbook V1.0 seed while preserving current-version edits", () => {
    const legacy = { ...initialState, providerProfiles: initialState.providerProfiles.map((profile, index) => index === 0 ? { ...profile, displayName: "Retired Provider Name", sourceWorkbookVersion: "V1.0" } : profile) };
    const migrated = normalizeSimulationState(legacy);
    expect(migrated.providerProfiles).toHaveLength(20);
    expect(migrated.providerProfiles[0].displayName).not.toBe("Retired Provider Name");
    expect(migrated.providerProfiles[0].sourceWorkbookVersion).toBe("provider-workbook-v1.0-replacement-2026-12-02");
  });

  it("replaces retired seed records without deleting unrelated user-created simulation data", () => {
    const legacy = {
      ...initialState,
      activePersonaId: "hirer_demo_01",
      requirements: [
        { id: "REQ-DEMO-001", title: "Retired sample", category: "Home Tuition", description: "Old", locality: "Kukatpally", budget: "₹400", owner: "hirer_demo_01", status: "Open", createdAt: "seed" },
        { id: "REQ-CUSTOM-001", title: "User-created", category: "Cooking", description: "Custom", locality: "Miyapur", budget: "₹500", owner: "hirer_demo_01", status: "Open", createdAt: "custom" },
      ],
      applications: [
        { id: "APP-DEMO-001", requirementId: "REQ-DEMO-001", providerId: "provider_demo_01", providerName: "Ananya Rao", message: "Old", status: "Submitted" },
        { id: "APP-CUSTOM-001", requirementId: "REQ-CUSTOM-001", providerId: "provider_demo_02", providerName: "Farah Begum", message: "Custom", status: "Submitted" },
      ],
      bookings: [
        { id: "BK-DEMO-001", service: "Old sample", providerId: "provider_demo_01", providerName: "Ananya Rao", hirerId: "hirer_demo_01", hirerName: "Old Hirer", status: "Requested", proposal: { version: 1, date: "2026-12-10", start: "10:00", end: "11:00", price: 500, notes: "Old", providerApproved: false, hirerApproved: false }, history: [] },
        { id: "BK-CUSTOM-001", service: "Custom service", providerId: "provider_demo_02", providerName: "Farah Begum", hirerId: "hirer_demo_01", hirerName: "Sravani Kolli", status: "Requested", proposal: { version: 1, date: "2026-12-11", start: "10:00", end: "11:00", price: 600, notes: "Custom", providerApproved: false, hirerApproved: false }, history: [] },
      ],
      messages: [
        { id: "MSG-001", bookingId: "BK-DEMO-001", sender: "Old", text: "Old", time: "seed" },
        { id: "MSG-CUSTOM-001", bookingId: "BK-CUSTOM-001", sender: "Custom", text: "Custom", time: "custom" },
      ],
      notices: [
        { id: "N-001", recipientId: "hirer_demo_01", title: "Old", body: "Old", read: false },
        { id: "N-CUSTOM-001", recipientId: "hirer_demo_01", title: "Custom", body: "Custom", read: false },
      ],
    };
    const migrated = normalizeSimulationState(legacy);
    expect(migrated.activePersonaId).toBe("hirer_demo_01");
    expect(migrated.requirements.some(item => item.id === "REQ-DEMO-001")).toBe(false);
    expect(migrated.requirements.some(item => item.id === "REQ-CUSTOM-001")).toBe(true);
    expect(migrated.requirements).toHaveLength(15);
    expect(migrated.applications.map(item => item.id)).toEqual(["APP-CUSTOM-001"]);
    expect(migrated.bookings.map(item => item.id)).toEqual(["BK-CUSTOM-001"]);
    expect(migrated.messages.map(item => item.id)).toEqual(["MSG-CUSTOM-001"]);
    expect(migrated.notices.map(item => item.id)).toEqual(["N-CUSTOM-001"]);
  });
});
