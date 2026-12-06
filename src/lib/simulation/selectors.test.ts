import { describe, expect, it } from "vitest";
import { initialState, PERSONAS } from "./seed";
import { getHirerDashboardSummary, getProviderDashboardSummary } from "./selectors";
import type { SimulationState } from "./types";

function stateWithMessages(messages: SimulationState["messages"]): SimulationState {
  return {
    ...initialState,
    messages,
    requirements: initialState.requirements.map(item => item.id === "REQ-001" ? { ...item, status: "Open" as const } : item),
    applications: [{ id: "APP-DEMO-001", requirementId: "REQ-001", providerId: "provider_demo_01", providerName: "Ananya Rao", message: "Demo application", status: "Submitted" }],
    bookings: [
      { id: "BK-DEMO-001", service: "Home Tuition", providerId: "provider_demo_01", providerName: "Ananya Rao", hirerId: "hirer_demo_01", hirerName: "Sravani Kolli", status: "Awaiting approval", proposal: { version: 1, date: "2026-12-08", start: "10:00", end: "11:00", price: 500, notes: "Demo", providerApproved: false, hirerApproved: false }, history: [] },
      { id: "BK-DEMO-002", service: "Tailoring", providerId: "provider_demo_02", providerName: "Farah Begum", hirerId: "hirer_demo_02", hirerName: "Irfan Siddiqui", status: "Confirmed", proposal: { version: 1, date: "2026-12-09", start: "10:00", end: "11:00", price: 500, notes: "Demo", providerApproved: true, hirerApproved: true }, history: [] },
    ],
  };
}

describe("dashboard unread-message summaries", () => {
  it("counts only incoming unread booking and application messages for a provider", () => {
    const messages: SimulationState["messages"] = [
      { id: "booking-in", bookingId: "BK-DEMO-001", sender: "Sravani Kolli", senderId: "hirer_demo_01", text: "A", time: "demo" },
      { id: "booking-read", bookingId: "BK-DEMO-001", sender: "Sravani Kolli", senderId: "hirer_demo_01", text: "B", time: "demo", readBy: ["provider_demo_01"] },
      { id: "booking-own", bookingId: "BK-DEMO-001", sender: "Ananya Rao", senderId: "provider_demo_01", text: "C", time: "demo", readBy: ["provider_demo_01"] },
      { id: "application-in", applicationId: "APP-DEMO-001", sender: "Sravani Kolli", senderId: "hirer_demo_01", text: "D", time: "demo" },
      { id: "unrelated", bookingId: "BK-DEMO-002", sender: "Irfan Siddiqui", senderId: "hirer_demo_02", text: "E", time: "demo" },
    ];
    const provider = PERSONAS.find(persona => persona.id === "provider_demo_01")!;
    expect(getProviderDashboardSummary(stateWithMessages(messages), provider).unreadMessages).toBe(2);
  });

  it("counts only messages belonging to a hirer's own bookings and requirements", () => {
    const messages: SimulationState["messages"] = [
      { id: "booking-in", bookingId: "BK-DEMO-001", sender: "Ananya Rao", senderId: "provider_demo_01", text: "A", time: "demo" },
      { id: "application-in", applicationId: "APP-DEMO-001", sender: "Ananya Rao", senderId: "provider_demo_01", text: "B", time: "demo" },
      { id: "booking-other", bookingId: "BK-DEMO-002", sender: "Farah Begum", senderId: "provider_demo_02", text: "C", time: "demo" },
      { id: "already-read", bookingId: "BK-DEMO-001", sender: "Ananya Rao", senderId: "provider_demo_01", text: "D", time: "demo", readBy: ["hirer_demo_01"] },
      { id: "own-message", bookingId: "BK-DEMO-001", sender: "Sravani Kolli", senderId: "hirer_demo_01", text: "E", time: "demo", readBy: ["hirer_demo_01"] },
    ];
    const hirer = PERSONAS.find(persona => persona.id === "hirer_demo_01")!;
    expect(getHirerDashboardSummary(stateWithMessages(messages), hirer).unreadMessages).toBe(2);
  });

  it("supports legacy messages without sender IDs using the sender name", () => {
    const messages: SimulationState["messages"] = [
      { id: "legacy-in", bookingId: "BK-DEMO-001", sender: "Sravani Kolli", text: "A", time: "demo" },
    ];
    const provider = PERSONAS.find(persona => persona.id === "provider_demo_01")!;
    expect(getProviderDashboardSummary(stateWithMessages(messages), provider).unreadMessages).toBe(1);
  });
});


import { getPublicProviderProfile } from "./selectors";
import type { ProviderProfile } from "./types";

describe("public provider visibility", () => {
  it("does not expose an unsaved provider profile that defaults to Hidden", () => {
    expect(getPublicProviderProfile(initialState, "provider_demo_01")).toBeUndefined();
  });

  it("exposes a provider only after an explicit Visible profile is saved", () => {
    const profile: ProviderProfile = {
      providerId: "provider_demo_01", displayName: "Ananya Rao", bio: "Demo profile", area: "Kukatpally",
      visibility: "Visible", verificationStatus: "Approved (demo)", profilePhotoDataUrl: "data:image/png;base64,ZmFrZQ==", profilePhotoStatus: "Approved (demo)", updatedAt: "demo", services: [{
        id: "service-visible-01", name: "Mathematics tutoring", category: "Home Tuition",
        description: "Demo service", price: "₹400 / session", priceType: "Fixed", mode: "Remote", available: true,
      }],
    };
    const state: SimulationState = { ...initialState, providerProfiles: [profile] };
    expect(getPublicProviderProfile(state, "provider_demo_01")?.name).toBe("Ananya Rao");
  });

  it("hides a previously visible profile immediately after it is switched to Hidden", () => {
    const profile: ProviderProfile = {
      providerId: "provider_demo_01", displayName: "Ananya Rao", bio: "Demo profile", area: "Kukatpally",
      visibility: "Hidden", updatedAt: "demo", services: [{
        id: "service-hidden-01", name: "Mathematics tutoring", category: "Home Tuition",
        description: "Demo service", price: "₹400 / session", priceType: "Fixed", mode: "Remote", available: true,
      }],
    };
    const state: SimulationState = { ...initialState, providerProfiles: [profile] };
    expect(getPublicProviderProfile(state, "provider_demo_01")).toBeUndefined();
  });
});


describe("provider dashboard activity ordering", () => {
  it("orders activity newest first and keeps provider-owned activity scoped", () => {
    const provider = PERSONAS.find(persona => persona.id === "provider_demo_01")!;
    const otherProvider = PERSONAS.find(persona => persona.id === "provider_demo_02")!;
    const state: SimulationState = {
      ...initialState,
      activity: [
        { id: "older-own", actorId: provider.id, kind: "Booking updated", title: "Older booking update", detail: "Older", createdAt: "2026-12-01T10:00:00.000Z", relatedId: "BK-1" },
        { id: "other-provider", actorId: otherProvider.id, kind: "Booking updated", title: "Other provider update", detail: "Other", createdAt: "2026-12-04T10:00:00.000Z", relatedId: "BK-2" },
        { id: "newer-own", actorId: provider.id, kind: "Booking updated", title: "Newer booking update", detail: "Newer", createdAt: "2026-12-03T10:00:00.000Z", relatedId: "BK-3" },
      ],
    };
    const activity = getProviderDashboardSummary(state, provider).activity;
    expect(activity.map(item => item.id)).toEqual(["newer-own", "older-own"]);
  });

  it("counts unread notifications only for the active provider persona", () => {
    const provider = PERSONAS.find(persona => persona.id === "provider_demo_01")!;
    const state: SimulationState = {
      ...initialState,
      notices: [
        { id: "own-unread", recipientId: provider.id, title: "Own", body: "Own notice", read: false },
        { id: "own-read", recipientId: provider.id, title: "Read", body: "Read notice", read: true },
        { id: "other-unread", recipientId: "provider_demo_02", title: "Other", body: "Other notice", read: false },
      ],
    };
    expect(getProviderDashboardSummary(state, provider).unreadNotices).toBe(1);
  });
});


describe("hirer dashboard activity and notification summaries", () => {
  it("orders activity newest first and keeps it scoped to the Hirer's own requirements", () => {
    const hirer = PERSONAS.find(persona => persona.id === "hirer_demo_01")!;
    const otherHirer = PERSONAS.find(persona => persona.id === "hirer_demo_02")!;
    const ownRequirement = initialState.requirements.find(item => item.owner === hirer.id)!;
    const otherRequirement = initialState.requirements.find(item => item.owner === otherHirer.id)!;
    const state: SimulationState = {
      ...initialState,
      activity: [
        { id: "old-own", actorId: hirer.id, kind: "Requirement created", title: "Older", detail: "Older", createdAt: "2026-12-01T10:00:00.000Z", relatedId: ownRequirement.id },
        { id: "other-hirer", actorId: otherHirer.id, kind: "Requirement created", title: "Other", detail: "Other", createdAt: "2026-12-05T10:00:00.000Z", relatedId: otherRequirement.id },
        { id: "new-own", actorId: hirer.id, kind: "Requirement created", title: "Newer", detail: "Newer", createdAt: "2026-12-04T10:00:00.000Z", relatedId: ownRequirement.id },
      ],
    };
    expect(getHirerDashboardSummary(state, hirer).activity.slice(0, 2).map(item => item.id)).toEqual(["new-own", "old-own"]);
  });

  it("counts unread notifications only for the active Hirer persona", () => {
    const hirer = PERSONAS.find(persona => persona.id === "hirer_demo_01")!;
    const state: SimulationState = { ...initialState, notices: [
      { id: "hirer-unread", recipientId: hirer.id, title: "Own", body: "Own notice", read: false },
      { id: "hirer-read", recipientId: hirer.id, title: "Read", body: "Read notice", read: true },
      { id: "other-unread", recipientId: "hirer_demo_02", title: "Other", body: "Other notice", read: false },
    ] };
    expect(getHirerDashboardSummary(state, hirer).unreadNotices).toBe(1);
  });
});
