import { PERSONAS } from "./seed";
import type { Booking, SimulationState } from "./types";
import { validateBookingProposal } from "./booking-proposal";

export type ApplicationBookingProposal = {
  date: string;
  start: string;
  end: string;
  price: number;
  notes: string;
};

/** Creates a separate, unapproved booking proposal from an owner's shortlisted application. */
export function createBookingFromShortlistedApplication(
  state: SimulationState,
  applicationId: string,
  actorId: string,
  proposal: ApplicationBookingProposal,
): SimulationState {
  const actor = PERSONAS.find(persona => persona.id === actorId);
  const application = state.applications.find(item => item.id === applicationId);
  if (!actor || actor.role !== "hirer" || !application || application.status !== "Shortlisted") return state;
  const requirement = state.requirements.find(item => item.id === application.requirementId);
  if (!requirement || requirement.owner !== actor.id || requirement.status !== "Open") return state;
  if (state.bookings.some(item => item.applicationId === application.id)) return state;
  if (validateBookingProposal(proposal).length > 0 || !proposal.notes.trim()) return state;
  const provider = PERSONAS.find(persona => persona.id === application.providerId);
  if (!provider || provider.role !== "provider") return state;

  const now = new Date().toISOString();
  const bookingId = `BK-${Date.now()}-${application.id}`;
  const booking: Booking = {
    id: bookingId,
    service: `${requirement.category} · ${requirement.title}`,
    providerId: provider.id,
    providerName: application.providerName,
    hirerId: actor.id,
    hirerName: actor.name,
    status: "Requested",
    proposal: { version: 1, ...proposal, providerApproved: false, hirerApproved: false },
    history: [`Initial proposal created from shortlisted application ${application.id}; both participant approvals pending`],
    applicationId: application.id,
  };
  return {
    ...state,
    bookings: [booking, ...state.bookings],
    notices: [{
      id: `N-${Date.now()}-${provider.id}`,
      recipientId: provider.id,
      title: "Booking proposal received",
      body: `A separate booking proposal was created for ${requirement.title}. Review proposal v1 in your booking workspace. It is not confirmed until both participants approve the same version.`,
      read: false,
      createdAt: now, href: `/bookings/${bookingId}`, relatedType: "booking", relatedId: bookingId,
    }, ...state.notices],
    activity: [{
      id: `EV-${Date.now()}`,
      actorId: actor.id,
      kind: "Booking updated",
      title: "Booking proposal created",
      detail: `${requirement.title} · ${bookingId} · application ${application.id}`,
      createdAt: now,
      relatedId: bookingId,
    }, ...state.activity],
  };
}
