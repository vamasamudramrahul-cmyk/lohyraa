import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { shortlistRequirementApplication } from "./application-workflow";
import { createBookingFromShortlistedApplication } from "./application-booking";

const requirementId = "REQ-002";
const applicationId = "APP-BOOKING-TEST-001";
const proposal = { date: "2026-12-10", start: "10:00", end: "11:00", price: 500, notes: "Initial proposal for discussion" };
const testState = {
  ...initialState,
  requirements: initialState.requirements.map(item => item.id === requirementId ? { ...item, status: "Open" as const } : item),
  applications: [{ id: applicationId, requirementId, providerId: "provider_demo_01", providerName: "Ananya Rao", message: "I can support the requested lessons.", status: "Submitted" as const }],
};
const shortlisted = shortlistRequirementApplication(testState, applicationId, "hirer_demo_02");

describe("booking proposal from shortlisted application", () => {
  it("creates a separate unconfirmed proposal linked to the application", () => {
    const after = createBookingFromShortlistedApplication(shortlisted, applicationId, "hirer_demo_02", proposal);
    const created = after.bookings.find(item => item.applicationId === applicationId);
    expect(created).toMatchObject({ status: "Requested", applicationId, proposal: { version: 1, providerApproved: false, hirerApproved: false } });
    expect(after.requirements.find(item => item.id === requirementId)?.status).toBe("Open");
    expect(after.notices[0]).toMatchObject({ recipientId: "provider_demo_01", title: "Booking proposal received" });
  });

  it("does not create or confirm a booking from an unshortlisted application", () => {
    expect(createBookingFromShortlistedApplication(testState, applicationId, "hirer_demo_02", proposal)).toBe(testState);
  });

  it("rejects another hirer's attempt to create the proposal", () => {
    expect(createBookingFromShortlistedApplication(shortlisted, applicationId, "hirer_demo_01", proposal)).toBe(shortlisted);
  });

  it("prevents duplicate booking proposals for one application", () => {
    const once = createBookingFromShortlistedApplication(shortlisted, applicationId, "hirer_demo_02", proposal);
    expect(createBookingFromShortlistedApplication(once, applicationId, "hirer_demo_02", proposal)).toBe(once);
  });

  it("rejects invalid schedule and price values", () => {
    expect(createBookingFromShortlistedApplication(shortlisted, applicationId, "hirer_demo_02", { ...proposal, end: "09:00" })).toBe(shortlisted);
    expect(createBookingFromShortlistedApplication(shortlisted, applicationId, "hirer_demo_02", { ...proposal, price: 0 })).toBe(shortlisted);
    expect(createBookingFromShortlistedApplication(shortlisted, applicationId, "hirer_demo_02", { ...proposal, date: "2026-02-31" })).toBe(shortlisted);
  });
});
