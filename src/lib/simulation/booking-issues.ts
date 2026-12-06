import type { Booking, DisputeCase, SimulationState } from "./types";

/** Atomically records a Hirer completion issue only while the booking awaits confirmation. */
export function recordCompletionIssue(
  current: SimulationState,
  input: { bookingId: string; hirerId: string; description: string; caseId: string; now: string },
): SimulationState {
  const description = input.description.trim();
  if (description.length < 5 || current.disputeCases.some(item => item.id === input.caseId)) return current;
  const booking = current.bookings.find(item => item.id === input.bookingId);
  if (!booking || booking.hirerId !== input.hirerId || booking.status !== "Completion awaiting hirer") return current;

  const issue: DisputeCase = {
    id: input.caseId,
    bookingId: booking.id,
    openedBy: input.hirerId,
    respondentId: booking.providerId,
    category: "Completion issue",
    description,
    status: "Open",
    createdAt: input.now,
    updatedAt: input.now,
  };
  const updatedBooking: Booking = {
    ...booking,
    status: "Issue raised",
    history: [...booking.history, `Hirer raised linked demo case ${input.caseId}: ${description}`],
  };
  return {
    ...current,
    bookings: current.bookings.map(item => item.id === booking.id ? updatedBooking : item),
    disputeCases: [issue, ...current.disputeCases],
    notices: [{
      id: `N-${input.caseId}-${booking.providerId}`,
      recipientId: booking.providerId,
      title: "Booking issue raised",
      body: `A completion issue was recorded for ${booking.id}. Case ${input.caseId} is open in this demo.`,
      read: false,
      createdAt: input.now, href: `/bookings/${booking.id}`, relatedType: "booking", relatedId: booking.id,
    }, ...current.notices],
    activity: [{
      id: `EV-${input.caseId}`,
      actorId: input.hirerId,
      kind: "Booking updated",
      title: "Booking issue raised",
      detail: `${booking.service} · ${input.caseId}`,
      createdAt: input.now,
      relatedId: booking.id,
    }, ...current.activity],
  };
}
