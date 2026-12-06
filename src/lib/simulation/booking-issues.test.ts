import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { recordCompletionIssue } from "./booking-issues";
import type { Booking, SimulationState } from "./types";

const booking: Booking = {
  id: "BK-ISSUE-01", service: "Home tuition", providerId: "provider_demo_01", providerName: "Ananya Rao",
  hirerId: "hirer_demo_01", hirerName: "Meera Sharma", status: "Completion awaiting hirer",
  proposal: { version: 1, date: "2026-12-08", start: "10:00", end: "11:00", price: 600, notes: "Demo", providerApproved: true, hirerApproved: true },
  history: ["Provider declared completion in simulation"],
};
const state = { ...initialState, bookings: [booking] } as SimulationState;
const input = { bookingId: booking.id, hirerId: booking.hirerId, description: "The agreed service was incomplete", caseId: "CASE-ISSUE-01", now: "2026-12-02T04:00:00.000Z" };

describe("booking completion issue atomicity", () => {
  it("creates one linked case and moves the booking to Issue raised", () => {
    const next = recordCompletionIssue(state, input);
    expect(next.bookings[0].status).toBe("Issue raised");
    expect(next.disputeCases).toHaveLength(1);
    expect(next.disputeCases[0]).toMatchObject({ bookingId: booking.id, openedBy: booking.hirerId, respondentId: booking.providerId, status: "Open" });
    expect(next.notices[0].recipientId).toBe(booking.providerId);
    expect(next.activity[0].relatedId).toBe(booking.id);
  });
  it("rejects a repeated issue after the first atomic transition", () => {
    const once = recordCompletionIssue(state, input);
    const twice = recordCompletionIssue(once, { ...input, caseId: "CASE-ISSUE-02" });
    expect(twice).toBe(once);
    expect(twice.disputeCases).toHaveLength(1);
  });
  it("rejects another Hirer's attempt to raise an issue", () => {
    expect(recordCompletionIssue(state, { ...input, hirerId: "hirer_demo_02" })).toBe(state);
  });
  it("rejects issue creation outside completion review or with a short description", () => {
    const completed = { ...state, bookings: [{ ...booking, status: "Completed" as const }] };
    expect(recordCompletionIssue(completed, input)).toBe(completed);
    expect(recordCompletionIssue(state, { ...input, description: "no" })).toBe(state);
  });
});
