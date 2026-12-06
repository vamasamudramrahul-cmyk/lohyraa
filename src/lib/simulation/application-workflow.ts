import { PERSONAS } from "./seed";
import type { Application, SimulationState } from "./types";

/** Shortlisting is an expression of interest only; it never creates or confirms a booking. */
export function shortlistRequirementApplication(
  state: SimulationState,
  applicationId: string,
  actorId: string,
): SimulationState {
  const actor = PERSONAS.find(persona => persona.id === actorId);
  const application = state.applications.find(item => item.id === applicationId);
  if (!actor || !application || application.status === "Declined") return state;
  const requirement = state.requirements.find(item => item.id === application.requirementId);
  if (!requirement || requirement.status !== "Open") return state;
  if (actor.role !== "admin" && (actor.role !== "hirer" || actor.id !== requirement.owner)) return state;
  if (application.status === "Shortlisted") return state;

  const now = new Date().toISOString();
  const shortlisted: Application = { ...application, status: "Shortlisted" };
  return {
    ...state,
    applications: state.applications.map(item => item.id === applicationId ? shortlisted : item),
    notices: [{
      id: `N-${Date.now()}-${application.providerId}`,
      recipientId: application.providerId,
      title: "Application shortlisted",
      body: `Your application for ${requirement.title} was shortlisted. Continue the discussion in your application conversation. This is not a booking confirmation.`,
      read: false,
      createdAt: now, href: "/provider/applications", relatedType: "application", relatedId: application.id,
    }, ...state.notices],
    activity: [{
      id: `EV-${Date.now()}`,
      actorId: actor.id,
      kind: "Application shortlisted",
      title: "Application shortlisted",
      detail: `${requirement.title} · ${application.providerName}`,
      createdAt: now,
      relatedId: applicationId,
    }, ...state.activity],
  };
}

export type ApplicationSubmissionRejection = "requirement-unavailable" | "already-applied" | "message-too-short";

/** Validate a Provider's application before the store records a local simulation event. */
export function validateApplicationSubmission(
  state: SimulationState,
  requirementId: string,
  providerId: string,
  message: string,
): ApplicationSubmissionRejection | null {
  const requirement = state.requirements.find(item => item.id === requirementId);
  if (!requirement || requirement.status !== "Open") return "requirement-unavailable";
  if (state.applications.some(item => item.requirementId === requirementId && item.providerId === providerId)) return "already-applied";
  if (message.trim().length < 10) return "message-too-short";
  return null;
}
