import type { ReviewRecord, SimulationState } from "./types";

export function submitBookingReview(
  current: SimulationState,
  input: { bookingId: string; authorId: string; subjectId: string; rating: number; text: string; reviewId: string; now: string },
): SimulationState {
  const text = input.text.trim();
  const booking = current.bookings.find(item => item.id === input.bookingId);
  if (!booking || booking.status !== "Completed" || text.length < 5 || text.length > 1000) return current;
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5 || !input.reviewId.trim()) return current;
  const expectedSubject = booking.providerId === input.authorId ? booking.hirerId : booking.hirerId === input.authorId ? booking.providerId : null;
  if (!expectedSubject || expectedSubject !== input.subjectId) return current;
  if (current.reviews.some(item => item.bookingId === booking.id && item.authorId === input.authorId) || current.reviews.some(item => item.id === input.reviewId)) return current;
  const review: ReviewRecord = { id: input.reviewId, bookingId: booking.id, authorId: input.authorId, subjectId: input.subjectId, rating: input.rating, text, createdAt: input.now };
  return { ...current, reviews: [review, ...current.reviews] };
}

export function reportBookingReview(
  current: SimulationState,
  input: { reviewId: string; reporterId: string; reason: string; now: string },
): SimulationState {
  const reason = input.reason.trim();
  if (!reason || reason.length > 500) return current;
  const target = current.reviews.find(item => item.id === input.reviewId);
  if (!target || target.subjectId !== input.reporterId || target.authorId === input.reporterId || target.reportReason) return current;
  const booking = current.bookings.find(item => item.id === target.bookingId && item.status === "Completed");
  const reciprocal = current.reviews.some(item => item.bookingId === target.bookingId && item.authorId === input.reporterId && item.subjectId === target.authorId);
  if (!booking || !reciprocal) return current;
  return { ...current, reviews: current.reviews.map(item => item.id === target.id && !item.reportReason ? { ...item, reportReason: reason, reportBy: input.reporterId, reportedAt: input.now, reportStatus: "Open" as const } : item) };
}

export function getReciprocalReviewPair(reviews: ReviewRecord[], bookingId: string, participantId: string, otherParticipantId: string) {
  const own = reviews.find(item => item.bookingId === bookingId && item.authorId === participantId && item.subjectId === otherParticipantId);
  const other = reviews.find(item => item.bookingId === bookingId && item.authorId === otherParticipantId && item.subjectId === participantId);
  return own && other ? { own, other } : null;
}
