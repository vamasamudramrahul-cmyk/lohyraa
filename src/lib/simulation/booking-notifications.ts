import type { Booking, Persona } from "./types";

/** Admin-facilitated demo changes are visible to both booking participants. */
export function getBookingNoticeRecipients(booking: Booking, actor?: Persona): string[] {
  if (actor?.role === "admin") return [booking.providerId, booking.hirerId];
  if (actor?.id === booking.providerId) return [booking.hirerId];
  if (actor?.id === booking.hirerId) return [booking.providerId];
  return [booking.providerId, booking.hirerId];
}

/** Detects every proposal-state change that should be visible to the other participant. */
export function hasBookingNotificationChange(before: Booking, after: Booking): boolean {
  return before.status !== after.status
    || before.proposal.version !== after.proposal.version
    || before.proposal.providerApproved !== after.proposal.providerApproved
    || before.proposal.hirerApproved !== after.proposal.hirerApproved
    || before.review !== after.review;
}
