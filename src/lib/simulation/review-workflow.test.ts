import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { getReciprocalReviewPair, reportBookingReview, submitBookingReview } from "./review-workflow";
import type { Booking, ReviewRecord, SimulationState } from "./types";

const booking: Booking = { id: "BK-REV-01", service: "Home tuition", providerId: "provider_demo_01", providerName: "Ananya Rao", hirerId: "hirer_demo_01", hirerName: "Meera Sharma", status: "Completed", proposal: { version: 1, date: "2026-12-08", start: "10:00", end: "11:00", price: 600, notes: "Demo", providerApproved: true, hirerApproved: true }, history: [] };
const state = { ...initialState, bookings: [booking], reviews: [] } as SimulationState;
const providerReview: ReviewRecord = { id: "REV-P", bookingId: booking.id, authorId: booking.providerId, subjectId: booking.hirerId, rating: 5, text: "Clear communication", createdAt: "2026-12-02T04:00:00Z" };
const hirerReview: ReviewRecord = { id: "REV-H", bookingId: booking.id, authorId: booking.hirerId, subjectId: booking.providerId, rating: 4, text: "Service completed well", createdAt: "2026-12-02T04:01:00Z" };
const input = { bookingId: booking.id, authorId: booking.providerId, subjectId: booking.hirerId, rating: 5, text: "  Clear communication  ", reviewId: "REV-P", now: "2026-12-02T04:00:00Z" };

describe("reciprocal booking review workflow", () => {
  it("accepts one valid review for a completed booking", () => expect(submitBookingReview(state, input).reviews[0]).toMatchObject({ authorId: booking.providerId, subjectId: booking.hirerId, text: "Clear communication", rating: 5 }));
  it("rejects duplicates, wrong participants, invalid ratings and non-completed bookings", () => {
    const duplicateState = { ...state, reviews: [providerReview] };
    expect(submitBookingReview(duplicateState, input)).toBe(duplicateState);
    expect(submitBookingReview(state, { ...input, authorId: "other" })).toBe(state);
    expect(submitBookingReview(state, { ...input, rating: 6 })).toBe(state);
    expect(submitBookingReview({ ...state, bookings: [{ ...booking, status: "Cancelled" }] }, input)).toMatchObject({ reviews: [] });
  });
  it("keeps each review blind until the reciprocal participant submits", () => {
    expect(getReciprocalReviewPair([providerReview], booking.id, booking.providerId, booking.hirerId)).toBeNull();
    expect(getReciprocalReviewPair([providerReview, hirerReview], booking.id, booking.providerId, booking.hirerId)).toEqual({ own: providerReview, other: hirerReview });
  });
  it("allows the review subject to report only after reciprocal submission, once", () => {
    const pairState = { ...state, reviews: [providerReview, hirerReview] };
    const reported = reportBookingReview(pairState, { reviewId: "REV-P", reporterId: booking.hirerId, reason: "Personal information", now: "2026-12-02T04:02:00Z" });
    expect(reported.reviews.find(item => item.id === "REV-P")).toMatchObject({ reportBy: booking.hirerId, reportStatus: "Open" });
    expect(reportBookingReview(reported, { reviewId: "REV-P", reporterId: booking.hirerId, reason: "Other concern", now: "later" })).toBe(reported);
    expect(reportBookingReview({ ...state, reviews: [providerReview] }, { reviewId: "REV-P", reporterId: booking.hirerId, reason: "Other concern", now: "later" })).toMatchObject({ reviews: [providerReview] });
  });
});
