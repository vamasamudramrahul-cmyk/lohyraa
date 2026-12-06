import { describe, expect, it } from "vitest";
import type { Booking } from "./types";
import { transitionBooking } from "./booking-transitions";

const base: Booking = {
  id: "BK-TRANSITION-001", service: "Demo service", providerId: "provider_demo_01", providerName: "Ananya Rao",
  hirerId: "hirer_demo_01", hirerName: "Meera Sharma", status: "Requested",
  proposal: { version: 1, date: "2026-12-10", start: "10:00", end: "11:00", price: 500, notes: "Initial proposal", providerApproved: false, hirerApproved: false },
  history: ["Initial proposal created"],
};
const validReschedule = { date: "2026-12-12", start: "12:00", end: "13:00", price: 650, notes: "New schedule proposal" };

describe("guarded booking lifecycle transitions", () => {
  it("requires both participants to approve the same proposal version", () => {
    const provider = transitionBooking(base, "provider_demo_01", { type: "approve", proposalVersion: 1 });
    expect(provider.status).toBe("Awaiting approval");
    expect(provider.proposal.providerApproved).toBe(true);
    expect(provider.proposal.hirerApproved).toBe(false);
    const confirmed = transitionBooking(provider, "hirer_demo_01", { type: "approve", proposalVersion: 1 });
    expect(confirmed.status).toBe("Confirmed");
    expect(confirmed.confirmedProposal).toEqual(confirmed.proposal);
  });

  it("rejects stale proposal approvals and duplicate approval events", () => {
    expect(transitionBooking(base, "provider_demo_01", { type: "approve", proposalVersion: 0 })).toBe(base);
    const once = transitionBooking(base, "provider_demo_01", { type: "approve", proposalVersion: 1 });
    expect(transitionBooking(once, "provider_demo_01", { type: "approve", proposalVersion: 1 })).toBe(once);
  });

  it("rejects cross-persona and unknown-actor approvals", () => {
    expect(transitionBooking(base, "hirer_demo_02", { type: "approve", proposalVersion: 1 })).toBe(base);
    expect(transitionBooking(base, "provider_demo_02", { type: "approve", proposalVersion: 1 })).toBe(base);
    expect(transitionBooking(base, "unknown", { type: "approve", proposalVersion: 1 })).toBe(base);
  });

  it("lets only Admin run the explicitly-labelled counterpart simulation", () => {
    expect(transitionBooking(base, "provider_demo_01", { type: "simulate-counterpart-approval", proposalVersion: 1 })).toBe(base);
    const adminId = "admin_demo_01";
    const simulated = transitionBooking(base, adminId, { type: "simulate-counterpart-approval", proposalVersion: 1 });
    expect(simulated.status).toBe("Confirmed");
    expect(simulated.history.at(-1)).toContain("not independent consent");
  });

  it("creates a new reschedule version and resets both approvals while retaining confirmed terms", () => {
    const confirmed: Booking = { ...base, status: "Confirmed", proposal: { ...base.proposal, providerApproved: true, hirerApproved: true }, confirmedProposal: { ...base.proposal, providerApproved: true, hirerApproved: true } };
    const changed = transitionBooking(confirmed, "hirer_demo_01", { type: "reschedule", proposalVersion: 1, proposal: validReschedule });
    expect(changed.status).toBe("Change proposed");
    expect(changed.proposal).toMatchObject({ version: 2, providerApproved: false, hirerApproved: false, date: validReschedule.date });
    expect(changed.confirmedProposal?.date).toBe(base.proposal.date);
    expect(transitionBooking(changed, "provider_demo_01", { type: "approve", proposalVersion: 1 })).toBe(changed);
  });

  it("rejects invalid, stale and unauthorized reschedule proposals", () => {
    expect(transitionBooking(base, "hirer_demo_01", { type: "reschedule", proposalVersion: 0, proposal: validReschedule })).toBe(base);
    expect(transitionBooking(base, "hirer_demo_02", { type: "reschedule", proposalVersion: 1, proposal: validReschedule })).toBe(base);
    expect(transitionBooking(base, "hirer_demo_01", { type: "reschedule", proposalVersion: 1, proposal: { ...validReschedule, end: "11:00" } })).toBe(base);
  });

  it("allows participant cancellation with a reason and rejects duplicate/invalid cancellation", () => {
    expect(transitionBooking(base, "hirer_demo_01", { type: "cancel", reason: "  " })).toBe(base);
    const cancelled = transitionBooking(base, "provider_demo_01", { type: "cancel", reason: "Schedule no longer works" });
    expect(cancelled.status).toBe("Cancelled");
    expect(transitionBooking(cancelled, "hirer_demo_01", { type: "cancel", reason: "Another reason" })).toBe(cancelled);
  });

  it("enforces provider declaration followed by Hirer confirmation", () => {
    const confirmed: Booking = { ...base, status: "Confirmed", proposal: { ...base.proposal, providerApproved: true, hirerApproved: true } };
    expect(transitionBooking(confirmed, "hirer_demo_01", { type: "provider-declare-completion" })).toBe(confirmed);
    const awaiting = transitionBooking(confirmed, "provider_demo_01", { type: "provider-declare-completion" });
    expect(awaiting.status).toBe("Completion awaiting hirer");
    expect(transitionBooking(awaiting, "provider_demo_01", { type: "hirer-confirm-completion" })).toBe(awaiting);
    expect(transitionBooking(awaiting, "hirer_demo_01", { type: "hirer-confirm-completion" }).status).toBe("Completed");
  });
});
