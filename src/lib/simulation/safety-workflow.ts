import type { SafetyRecord } from "./types";

export type TrustedContactInput = { name: string; relationship: string; phone?: string; note?: string; primary: boolean };
export type SafetyRecordInput = { kind: "Manual check-in" | "Incident report" | "User report"; detail: string; category?: string; reportedAccountId?: string };
export type SafetyWorkflowResult<T> = { ok: true; value: T } | { ok: false; reason: "owner-required" | "invalid-input" | "contact-limit" | "record-not-found" | "not-owner" };

const clean = (value: string | undefined) => (value ?? "").trim();

export function saveTrustedContact(records: SafetyRecord[], ownerId: string | undefined, input: TrustedContactInput, now: string, id: string, editingId?: string): SafetyWorkflowResult<SafetyRecord[]> {
  if (!ownerId) return { ok: false, reason: "owner-required" };
  const name = clean(input.name), relationship = clean(input.relationship), phone = clean(input.phone), note = clean(input.note);
  if (!name || name.length > 80 || !relationship || relationship.length > 60 || phone.length > 40 || note.length > 500) return { ok: false, reason: "invalid-input" };
  const own = records.filter(record => record.ownerId === ownerId && record.kind === "Trusted contact");
  const existing = editingId ? own.find(record => record.id === editingId) : undefined;
  if (editingId && !existing) return { ok: false, reason: "not-owner" };
  if (!existing && own.length >= 3) return { ok: false, reason: "contact-limit" };
  const base = input.primary ? records.map(record => record.ownerId === ownerId && record.kind === "Trusted contact" ? { ...record, primary: false } : record) : records;
  const contact: SafetyRecord = { id: existing?.id ?? id, ownerId, kind: "Trusted contact", detail: note, time: existing?.time ?? now, primary: input.primary, contactName: name, contactRelationship: relationship, contactPhone: phone || undefined };
  return { ok: true, value: existing ? base.map(record => record.id === existing.id ? contact : record) : [contact, ...base] };
}

export function removeTrustedContact(records: SafetyRecord[], ownerId: string | undefined, contactId: string): SafetyWorkflowResult<SafetyRecord[]> {
  if (!ownerId) return { ok: false, reason: "owner-required" };
  const target = records.find(record => record.id === contactId && record.kind === "Trusted contact");
  if (!target) return { ok: false, reason: "record-not-found" };
  if (target.ownerId !== ownerId) return { ok: false, reason: "not-owner" };
  return { ok: true, value: records.filter(record => record.id !== contactId) };
}

export function createSafetyRecord(records: SafetyRecord[], ownerId: string | undefined, input: SafetyRecordInput, now: string, id: string): SafetyWorkflowResult<SafetyRecord[]> {
  if (!ownerId) return { ok: false, reason: "owner-required" };
  const detail = clean(input.detail);
  if (!detail || detail.length > 1000) return { ok: false, reason: "invalid-input" };
  const report = input.kind === "User report" || input.kind === "Incident report";
  const prefix = input.kind === "User report" ? `${clean(input.category) || "Other concern"} · Reported account: ${clean(input.reportedAccountId) || "Not specified"} · ` : "";
  const record: SafetyRecord = { id, ownerId, kind: input.kind, detail: `${prefix}${detail}`, time: now, ...(report ? { reviewStatus: "Open" as const } : {}) };
  return { ok: true, value: [record, ...records] };
}
