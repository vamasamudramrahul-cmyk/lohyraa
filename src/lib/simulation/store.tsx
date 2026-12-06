"use client";
import React from "react";
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { initialState, PERSONAS } from "./seed";
import { getBookingNoticeRecipients, hasBookingNotificationChange } from "./booking-notifications";
import { validateApplicationSubmission } from "./application-workflow";
import { readJson, writeJson } from "./storage";
import { buildRequirementRecord, validateRequirementInput, type CreateRequirementInput } from "./requirement-workflow";
import type { Booking, Persona, ProviderProfile, SimulationState } from "./types";

const KEY = "lohyra.simulation.v1";
export type CreateRequirementResult =
  | { ok: true; requirementId: string }
  | { ok: false; reason: "persona-required" | "invalid-input" };
export type ApplyResult =
  | { ok: true; applicationId: string }
  | { ok: false; reason: "persona-required" | "requirement-unavailable" | "already-applied" | "message-too-short" };

type SimulationContextValue = {
  state: SimulationState;
  ready: boolean;
  persistenceStatus: "checking" | "available" | "unavailable";
  activePersona: Persona | undefined;
  selectPersona: (id: string) => void;
  reset: () => void;
  createRequirement: (input: CreateRequirementInput) => CreateRequirementResult;
  apply: (requirementId: string, message: string) => ApplyResult;
  updateBooking: (id: string, fn: (booking: Booking) => Booking) => void;
  saveProviderProfile: (profile: ProviderProfile) => void;
  update: (fn: (current: SimulationState) => SimulationState) => void;
};

const SimulationContext = createContext<SimulationContextValue | null>(null);

export function normalizeSimulationState(value: unknown): SimulationState {
  if (!value || typeof value !== "object" || (value as SimulationState).version !== 1) return initialState;
  const raw = value as Partial<SimulationState>;
  const validPersonaIds = new Set(PERSONAS.map(persona => persona.id));
  return {
    ...initialState,
    ...raw,
    activePersonaId: raw.activePersonaId && validPersonaIds.has(raw.activePersonaId) ? raw.activePersonaId : null,
    reviews: Array.isArray(raw.reviews) ? raw.reviews.filter(item => !!item && typeof item.bookingId === "string" && !["BK-DEMO-001", "BK-DEMO-002"].includes(item.bookingId) && typeof item.authorId === "string" && typeof item.subjectId === "string" && typeof item.text === "string").map(item => ({ ...item, rating: typeof item.rating === "number" && Number.isInteger(item.rating) && item.rating >= 1 && item.rating <= 5 ? item.rating : undefined, moderationStatus: item.moderationStatus ?? "Pending" })) : [],
    // Migrate the former single sample requirement to the workbook's reviewed Draft dataset.
    // Preserve user-created requirements and unrelated existing simulation records.
    requirements: Array.isArray(raw.requirements)
      ? [...initialState.requirements.filter(seed => !raw.requirements!.some(item => item.id === seed.id)), ...raw.requirements.filter(item => item.id !== "REQ-DEMO-001")]
          .map(item => item.status === "Draft" ? { ...item, status: "Open" as const } : item)
      : initialState.requirements,
    applications: Array.isArray(raw.applications) ? raw.applications.filter(item => item.id !== "APP-DEMO-001" && item.requirementId !== "REQ-DEMO-001") : initialState.applications,
    // The previous sample bookings belonged to the retired Hirer seed personas; do not silently
    // reassign those fictional relationships to the workbook's new Hirers.
    bookings: Array.isArray(raw.bookings) ? raw.bookings.filter(item => !["BK-DEMO-001", "BK-DEMO-002"].includes(item.id)) : initialState.bookings,
    messages: Array.isArray(raw.messages) ? raw.messages.filter(item => !["BK-DEMO-001", "BK-DEMO-002"].includes(item.bookingId ?? "") && item.applicationId !== "APP-DEMO-001") : initialState.messages,
    messageReports: Array.isArray(raw.messageReports) ? raw.messageReports.filter(item => item.messageId !== "MSG-001") : [],
    // Records without explicit ownership are discarded rather than exposed to every persona.
    notices: Array.isArray(raw.notices) ? raw.notices.filter(notice => !!notice && typeof notice.recipientId === "string" && notice.id !== "N-001") : initialState.notices,
    safety: Array.isArray(raw.safety) ? raw.safety.filter(record => !!record && typeof record.ownerId === "string") : initialState.safety,
    moderation: Array.isArray(raw.moderation) ? raw.moderation : initialState.moderation,
    providerProfiles: Array.isArray(raw.providerProfiles) ? [...initialState.providerProfiles.map(seed => raw.providerProfiles!.find(saved => saved.providerId === seed.providerId && saved.sourceWorkbookVersion === "provider-workbook-v1.0-replacement-2026-12-02") ?? seed), ...raw.providerProfiles.filter(saved => saved.sourceWorkbookVersion === "provider-workbook-v1.0-replacement-2026-12-02" && !initialState.providerProfiles.some(seed => seed.providerId === saved.providerId))] : initialState.providerProfiles,
    payments: Array.isArray(raw.payments) ? raw.payments.filter(record => !!record && typeof record.bookingId === "string" && typeof record.reporterId === "string" && !["BK-DEMO-001", "BK-DEMO-002"].includes(record.bookingId)) : initialState.payments,
    disputeCases: Array.isArray(raw.disputeCases) ? raw.disputeCases.filter(record => !!record && typeof record.bookingId === "string" && typeof record.openedBy === "string" && !["BK-DEMO-001", "BK-DEMO-002"].includes(record.bookingId)) : initialState.disputeCases,
    activity: Array.isArray(raw.activity) ? raw.activity.filter(item => item.relatedId !== "REQ-DEMO-001" && item.relatedId !== "BK-DEMO-001" && item.relatedId !== "BK-DEMO-002") : initialState.activity,
    adminActions: Array.isArray(raw.adminActions) ? raw.adminActions.filter(item => !!item && typeof item.actorId === "string" && typeof item.targetId === "string") : [],
  };
}

function read(): { state: SimulationState; persistenceStatus: "available" | "unavailable" } {
  if (typeof window === "undefined") return { state: initialState, persistenceStatus: "unavailable" };
  try {
    const result = readJson(window.localStorage, KEY, initialState, normalizeSimulationState);
    return { state: result.value, persistenceStatus: result.ok ? "available" : "unavailable" };
  } catch {
    // Accessing the localStorage property itself can throw in restricted browser contexts.
    return { state: initialState, persistenceStatus: "unavailable" };
  }
}

function write(next: SimulationState): boolean {
  try { return writeJson(window.localStorage, KEY, next); }
  catch { return false; }
}

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<SimulationState>(initialState);
  const stateRef = useRef<SimulationState>(initialState);
  const [ready, setReady] = useState(false);
  const [persistenceStatus, setPersistenceStatus] = useState<"checking" | "available" | "unavailable">("checking");

  useEffect(() => {
    const restored = read();
    stateRef.current = restored.state;
    setState(restored.state);
    setPersistenceStatus(restored.persistenceStatus);
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === KEY || event.key === null) { try { const next = event.newValue ? normalizeSimulationState(JSON.parse(event.newValue)) : initialState; stateRef.current = next; setState(next); setPersistenceStatus("available"); } catch { stateRef.current = initialState; setState(initialState); setPersistenceStatus("unavailable"); } }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback((fn: (current: SimulationState) => SimulationState) => {
    const next = normalizeSimulationState(fn(stateRef.current));
    stateRef.current = next;
    setState(next);
    setPersistenceStatus(write(next) ? "available" : "unavailable");
  }, []);

  const activePersona = PERSONAS.find(persona => persona.id === state.activePersonaId);
  const selectPersona = useCallback((id: string) => {
    if (!PERSONAS.some(persona => persona.id === id)) return;
    update(current => ({ ...current, activePersonaId: id }));
  }, [update]);
  const reset = useCallback(() => {
    stateRef.current = initialState;
    setState(initialState);
    setPersistenceStatus(write(initialState) ? "available" : "unavailable");
  }, []);
  const createRequirement = useCallback((input: CreateRequirementInput): CreateRequirementResult => {
    // Check the active persona before any state transition so a rejected action never reports success.
    if (!activePersona || activePersona.role !== "hirer") return { ok: false, reason: "persona-required" };
    if (validateRequirementInput(input)) return { ok: false, reason: "invalid-input" };
    const owner = activePersona;
    const createdAt = new Date().toISOString();
    const id = `REQ-${Date.now()}`;
    const requirement = buildRequirementRecord(input, owner.id, id, createdAt);
    update(current => ({
      ...current,
      requirements: [requirement, ...current.requirements],
      notices: [{ id: `N-${Date.now()}`, recipientId: owner.id, title: "Requirement created", body: "Your fictional requirement is available in this demo.", read: false, createdAt, href: "/hirer/requirements", relatedType: "requirement", relatedId: id }, ...current.notices],
      activity: [{ id: `EV-${Date.now()}`, actorId: owner.id, kind: "Requirement created", title: "Requirement created", detail: requirement.title, createdAt, relatedId: id }, ...current.activity],
    }));
    return { ok: true, requirementId: id };
  }, [activePersona, update]);
  const apply = useCallback((requirementId: string, message: string): ApplyResult => {
    const persona = activePersona;
    if (!persona || persona.role !== "provider") return { ok: false, reason: "persona-required" };
    const rejection = validateApplicationSubmission(state, requirementId, persona.id, message);
    if (rejection) return { ok: false, reason: rejection };
    const requirement = state.requirements.find(item => item.id === requirementId)!;
    const applicationId = `APP-${Date.now()}`;
    update(current => ({
      ...current,
      applications: [{ id: applicationId, requirementId, providerId: persona.id, providerName: persona.name, message: message.trim(), status: "Submitted" }, ...current.applications],
      notices: [{ id: `N-${Date.now()}`, recipientId: requirement.owner, title: "New application", body: "A fictional provider applied to your requirement.", read: false, createdAt: new Date().toISOString(), href: "/hirer/requirements", relatedType: "application", relatedId: applicationId }, ...current.notices],
      activity: [{ id: `EV-${Date.now()}`, actorId: persona.id, kind: "Application submitted", title: "Application submitted", detail: requirement.title, createdAt: new Date().toISOString(), relatedId: requirementId }, ...current.activity],
    }));
    return { ok: true, applicationId };
  }, [activePersona, state.requirements, state.applications, update]);
  const updateBooking = useCallback((id: string, fn: (booking: Booking) => Booking) => {
    update(current => {
      const before = current.bookings.find(item => item.id === id);
      if (!before) return current;
      const after = fn(before);
      if (after === before) return current;
      const actor = PERSONAS.find(persona => persona.id === current.activePersonaId);
      const changed = hasBookingNotificationChange(before, after);
      if (!changed) return { ...current, bookings: current.bookings.map(item => item.id === id ? after : item) };
      const recipients = getBookingNoticeRecipients(before, actor);
      const title = after.proposal.version !== before.proposal.version ? "Booking proposal updated" : after.proposal.providerApproved !== before.proposal.providerApproved || after.proposal.hirerApproved !== before.proposal.hirerApproved ? "Booking approval updated" : after.status !== before.status ? `Booking ${after.status.toLowerCase()}` : "Booking activity updated";
      const body = `${before.service} · ${id}: ${title}. Review the latest booking details in your demo workspace.`;
      const now = new Date().toISOString();
      const event = { id: `EV-${Date.now()}`, actorId: actor?.id ?? "system_demo", kind: "Booking updated" as const, title, detail: `${before.service} · ${after.status}`, createdAt: now, relatedId: id };
      const notices = recipients.map(recipientId => ({ id: `N-${Date.now()}-${recipientId}`, recipientId, title, body, read: false, createdAt: now, href: `/bookings/${id}`, relatedType: "booking" as const, relatedId: id }));
      return {
        ...current,
        bookings: current.bookings.map(item => item.id === id ? after : item),
        notices: [...notices, ...current.notices],
        activity: [event, ...current.activity],
      };
    });
  }, [update]);

  const saveProviderProfile = useCallback((profile: ProviderProfile) => {
    update(current => ({ ...current, providerProfiles: [...current.providerProfiles.filter(item => item.providerId !== profile.providerId), profile] }));
  }, [update]);

  const value = useMemo(() => ({ state, ready, persistenceStatus, activePersona, selectPersona, reset, createRequirement, apply, updateBooking, saveProviderProfile, update }),
    [state, ready, persistenceStatus, activePersona, selectPersona, reset, createRequirement, apply, updateBooking, saveProviderProfile, update]);
  return <SimulationContext.Provider value={value}>{children}</SimulationContext.Provider>;
}

export function useSimulation() {
  const value = useContext(SimulationContext);
  if (!value) throw new Error("useSimulation must be used within SimulationProvider");
  return value;
}
