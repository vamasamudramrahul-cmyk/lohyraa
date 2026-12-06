import type { Notice, SafetyRecord } from "./types";

export function noticesForPersona(notices: Notice[], personaId: string | undefined) {
  return personaId ? notices.filter(notice => notice.recipientId === personaId) : [];
}

export function safetyForPersona(records: SafetyRecord[], personaId: string | undefined) {
  return personaId ? records.filter(record => record.ownerId === personaId) : [];
}

export function trustedContactsForPersona(records: SafetyRecord[], personaId: string | undefined) {
  return safetyForPersona(records, personaId).filter(record => record.kind === "Trusted contact");
}

export function clearPrimaryContact(records: SafetyRecord[], personaId: string) {
  return records.map(record => record.ownerId === personaId && record.kind === "Trusted contact"
    ? { ...record, primary: false }
    : record);
}

/** Mark only the selected persona's notice as read; preserve every other record. */
export function markNoticeRead(notices: Notice[], noticeId: string, personaId: string | undefined) {
  if (!personaId) return notices;
  return notices.map(notice => notice.id === noticeId && notice.recipientId === personaId
    ? { ...notice, read: true }
    : notice);
}

/** Mark all notices for one persona as read without touching other recipients. */
export function markAllNoticesRead(notices: Notice[], personaId: string | undefined) {
  if (!personaId) return notices;
  return notices.map(notice => notice.recipientId === personaId && !notice.read
    ? { ...notice, read: true }
    : notice);
}

/** Record an Admin review of a safety report without implying investigation or enforcement. */
export function markSafetyRecordReviewed(records: SafetyRecord[], recordId: string, reviewedAt: string) {
  return records.map(record => record.id === recordId && (record.kind === "Incident report" || record.kind === "User report") && record.reviewStatus !== "Reviewed"
    ? { ...record, reviewStatus: "Reviewed" as const, reviewedAt }
    : record);
}
