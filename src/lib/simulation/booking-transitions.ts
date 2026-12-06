import { PERSONAS } from "./seed";
import type { Booking, Proposal } from "./types";
import { validateBookingProposal } from "./booking-proposal";

export type BookingTransition =
  | { type: "approve"; proposalVersion: number }
  | { type: "simulate-counterpart-approval"; proposalVersion: number }
  | { type: "reschedule"; proposalVersion: number; proposal: Pick<Proposal, "date" | "start" | "end" | "price" | "notes"> }
  | { type: "cancel"; reason: string }
  | { type: "provider-declare-completion" }
  | { type: "hirer-confirm-completion" };

const TERMINAL_STATUSES = new Set<Booking["status"]>(["Cancelled", "Completed", "Issue raised"]);
const PROPOSAL_STATUSES = new Set<Booking["status"]>(["Requested", "Awaiting approval", "Change proposed"]);

/**
 * Applies one guarded lifecycle transition. The actor must be the matching demo
 * participant, except the explicitly-labelled Admin counterpart simulation.
 * Returns the same booking object for stale, duplicate, unauthorized or invalid actions.
 */
export function transitionBooking(booking: Booking, actorId: string, action: BookingTransition): Booking {
  const actor = PERSONAS.find(persona => persona.id === actorId);
  if (!actor) return booking;
  const isProvider = actor.role === "provider" && actor.id === booking.providerId;
  const isHirer = actor.role === "hirer" && actor.id === booking.hirerId;
  const isParticipant = isProvider || isHirer;

  if (action.type === "approve") {
    if (!isParticipant || !PROPOSAL_STATUSES.has(booking.status) || action.proposalVersion !== booking.proposal.version) return booking;
    if ((isProvider && booking.proposal.providerApproved) || (isHirer && booking.proposal.hirerApproved)) return booking;
    const proposal = {
      ...booking.proposal,
      providerApproved: isProvider ? true : booking.proposal.providerApproved,
      hirerApproved: isHirer ? true : booking.proposal.hirerApproved,
    };
    const confirmed = proposal.providerApproved && proposal.hirerApproved;
    return {
      ...booking,
      proposal,
      confirmedProposal: confirmed ? proposal : booking.confirmedProposal,
      status: confirmed ? "Confirmed" : "Awaiting approval",
      history: [...booking.history, `${actor.role} participant approved proposal v${proposal.version}${confirmed ? " · Both approvals recorded · Confirmed" : ""}`],
    };
  }

  if (action.type === "simulate-counterpart-approval") {
    if (actor.role !== "admin" || !PROPOSAL_STATUSES.has(booking.status) || action.proposalVersion !== booking.proposal.version) return booking;
    const proposal = { ...booking.proposal, providerApproved: true, hirerApproved: true };
    return {
      ...booking,
      proposal,
      confirmedProposal: proposal,
      status: "Confirmed",
      history: [...booking.history, `FACILITATED DEMO: counterpart approval simulated for proposal v${proposal.version}; not independent consent`],
    };
  }

  if (action.type === "reschedule") {
    if (!isParticipant || TERMINAL_STATUSES.has(booking.status) || !["Requested", "Awaiting approval", "Confirmed", "Change proposed"].includes(booking.status)) return booking;
    if (action.proposalVersion !== booking.proposal.version || validateBookingProposal(action.proposal).length > 0 || !action.proposal.notes.trim()) return booking;
    const proposal = {
      ...action.proposal,
      version: booking.proposal.version + 1,
      providerApproved: false,
      hirerApproved: false,
    };
    return {
      ...booking,
      confirmedProposal: booking.status === "Confirmed" ? (booking.confirmedProposal ?? booking.proposal) : booking.confirmedProposal,
      proposal,
      status: "Change proposed",
      history: [...booking.history, `Proposal v${proposal.version} submitted; both approvals reset`],
    };
  }

  if (action.type === "cancel") {
    if (!isParticipant || TERMINAL_STATUSES.has(booking.status) || action.reason.trim().length < 5) return booking;
    return { ...booking, status: "Cancelled", history: [...booking.history, `${actor.role} participant cancelled the demo booking. Reason: ${action.reason.trim()}`] };
  }

  if (action.type === "provider-declare-completion") {
    if (!isProvider || booking.status !== "Confirmed") return booking;
    return { ...booking, status: "Completion awaiting hirer", history: [...booking.history, "Provider declared completion in simulation"] };
  }

  if (action.type === "hirer-confirm-completion") {
    if (!isHirer || booking.status !== "Completion awaiting hirer") return booking;
    return { ...booking, status: "Completed", history: [...booking.history, "Hirer confirmed completion in simulation"] };
  }

  return booking;
}
