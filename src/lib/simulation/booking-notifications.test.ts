import { describe, expect, it } from "vitest";
import { getBookingNoticeRecipients, hasBookingNotificationChange } from "./booking-notifications";
import { PERSONAS } from "./seed";
import type { Booking } from "./types";

const booking: Booking = {
  id: "BK-TEST-01", service: "Home tuition", providerId: "provider_demo_01", providerName: "Ananya Rao",
  hirerId: "hirer_demo_01", hirerName: "Meera Sharma", status: "Awaiting approval",
  proposal: { version: 1, date: "2026-12-08", start: "10:00", end: "11:00", price: 600, notes: "Demo", providerApproved: false, hirerApproved: false }, history: [],
};

describe("booking status notification recipients", () => {
  it("notifies the hirer when the provider changes a booking", () => {
    expect(getBookingNoticeRecipients(booking, PERSONAS.find(persona => persona.id === booking.providerId))).toEqual([booking.hirerId]);
  });
  it("notifies the provider when the hirer changes a booking", () => {
    expect(getBookingNoticeRecipients(booking, PERSONAS.find(persona => persona.id === booking.hirerId))).toEqual([booking.providerId]);
  });
  it("notifies both participants for facilitator-controlled admin changes", () => {
    expect(getBookingNoticeRecipients(booking, PERSONAS.find(persona => persona.role === "admin"))).toEqual([booking.providerId, booking.hirerId]);
  });
  it("defaults to notifying both participants when the actor is unknown", () => {
    expect(getBookingNoticeRecipients(booking)).toEqual([booking.providerId, booking.hirerId]);
  });
});

describe("booking proposal notification change detection", () => {
  it("detects a participant approval even when the booking status stays Awaiting approval", () => {
    const after = { ...booking, proposal: { ...booking.proposal, providerApproved: true } };
    expect(after.status).toBe(booking.status);
    expect(hasBookingNotificationChange(booking, after)).toBe(true);
  });
  it("detects the second participant approval that confirms the same version", () => {
    const firstApproval = { ...booking, status: "Awaiting approval" as const, proposal: { ...booking.proposal, providerApproved: true } };
    const confirmed = { ...firstApproval, status: "Confirmed" as const, proposal: { ...firstApproval.proposal, hirerApproved: true } };
    expect(hasBookingNotificationChange(firstApproval, confirmed)).toBe(true);
  });
  it("detects a new proposal version and its reset approvals", () => {
    const changed = { ...booking, status: "Change proposed" as const, proposal: { ...booking.proposal, version: 2 } };
    expect(hasBookingNotificationChange(booking, changed)).toBe(true);
  });
  it("ignores an unchanged booking", () => {
    expect(hasBookingNotificationChange(booking, booking)).toBe(false);
  });
});
