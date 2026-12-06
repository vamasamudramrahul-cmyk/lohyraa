import type { Proposal } from "./types";

export type BookingProposalDraft = Pick<Proposal, "date" | "start" | "end" | "price" | "notes">;

/** Validate only the fields required for a coherent demo booking proposal. */
export function validateBookingProposal(draft: BookingProposalDraft): string[] {
  const errors: string[] = [];
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(draft.date) ? new Date(`${draft.date}T00:00:00Z`) : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== draft.date) {
    errors.push("Choose a valid service date.");
  }
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.start)) errors.push("Choose a valid start time.");
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.end)) errors.push("Choose a valid end time.");
  if (/^([01]\d|2[0-3]):[0-5]\d$/.test(draft.start) && /^([01]\d|2[0-3]):[0-5]\d$/.test(draft.end) && draft.end <= draft.start) {
    errors.push("End time must be later than start time.");
  }
  if (!Number.isFinite(draft.price) || draft.price <= 0) errors.push("Enter a price greater than zero.");
  return errors;
}
