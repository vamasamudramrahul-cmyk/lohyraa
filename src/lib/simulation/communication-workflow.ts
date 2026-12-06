import type { Message, MessageAttachment, Notice, Persona, SimulationState } from "./types";

export type ConversationThread = {
  key: string;
  kind: "booking" | "application";
  relatedId: string;
  label: string;
  peerId: string;
  unreadCount: number;
  lastMessageAt: number;
};

const timestamp = (message: Message) => {
  const parsed = Date.parse(message.createdAt ?? "");
  return Number.isFinite(parsed) ? parsed : 0;
};

export function getConversationThreads(state: SimulationState, persona?: Persona): ConversationThread[] {
  if (!persona) return [];
  const threads: ConversationThread[] = [];
  for (const booking of state.bookings) {
    const isParticipant = persona.id === booking.providerId || persona.id === booking.hirerId;
    if (persona.role !== "admin" && !isParticipant) continue;
    const peerId = persona.id === booking.providerId ? booking.hirerId : booking.providerId;
    const messages = state.messages.filter(message => message.bookingId === booking.id);
    threads.push({
      key: `booking:${booking.id}`, kind: "booking", relatedId: booking.id,
      label: `Booking · ${booking.service}`, peerId,
      unreadCount: persona.role === "admin" ? 0 : messages.filter(message => (message.senderId ? message.senderId !== persona.id : message.sender !== persona.name) && !(message.readBy ?? []).includes(persona.id)).length,
      lastMessageAt: messages.reduce((latest, message) => Math.max(latest, timestamp(message)), 0),
    });
  }
  for (const application of state.applications) {
    const requirement = state.requirements.find(item => item.id === application.requirementId);
    if (!requirement) continue;
    const isParticipant = persona.id === application.providerId || persona.id === requirement.owner;
    if (persona.role !== "admin" && !isParticipant) continue;
    const peerId = persona.id === application.providerId ? requirement.owner : application.providerId;
    const messages = state.messages.filter(message => message.applicationId === application.id);
    threads.push({
      key: `application:${application.id}`, kind: "application", relatedId: application.id,
      label: `Application · ${requirement.title}`, peerId,
      unreadCount: persona.role === "admin" ? 0 : messages.filter(message => (message.senderId ? message.senderId !== persona.id : message.sender !== persona.name) && !(message.readBy ?? []).includes(persona.id)).length,
      lastMessageAt: messages.reduce((latest, message) => Math.max(latest, timestamp(message)), 0),
    });
  }
  return threads.sort((a, b) => b.lastMessageAt - a.lastMessageAt || a.label.localeCompare(b.label));
}

export function messagesForThread(messages: Message[], thread?: ConversationThread): Message[] {
  if (!thread) return [];
  return messages.filter(message => thread.kind === "booking" ? message.bookingId === thread.relatedId : message.applicationId === thread.relatedId)
    .sort((a, b) => timestamp(a) - timestamp(b));
}

export function markThreadRead(messages: Message[], thread: ConversationThread | undefined, personaId: string | undefined): Message[] {
  if (!thread || !personaId) return messages;
  return messages.map(message => {
    const belongs = thread.kind === "booking" ? message.bookingId === thread.relatedId : message.applicationId === thread.relatedId;
    return belongs ? { ...message, readBy: [...new Set([...(message.readBy ?? []), personaId])] } : message;
  });
}

export type AttachmentValidation = "valid" | "missing" | "unsupported-type" | "too-large";
export const MAX_MESSAGE_ATTACHMENT_BYTES = 2 * 1024 * 1024;
export function validateMessageAttachment(file?: { size: number; type: string } | null): AttachmentValidation {
  if (!file) return "missing";
  if (!(file.type === "application/pdf" || ["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type))) return "unsupported-type";
  if (!Number.isFinite(file.size) || file.size <= 0 || file.size > MAX_MESSAGE_ATTACHMENT_BYTES) return "too-large";
  return "valid";
}

/** Only allow internal app destinations; malformed or external notification URLs fall back safely. */
export function safeNoticeHref(notice: Notice): string {
  const href = notice.href ?? "";
  if (!href.startsWith("/") || href.startsWith("//") || href.includes("\\") || /[\u0000-\u001f]/.test(href)) return "/notifications";
  const path = href.split(/[?#]/, 1)[0];
  const allowed = ["/notifications", "/communications", "/communications/application", "/communications/booking", "/provider/conversations", "/hirer/conversations", "/provider/applications", "/hirer/requirements", "/provider/bookings", "/hirer/bookings", "/safety/case", "/bookings/"];
  return allowed.some(prefix => path === prefix || (prefix.endsWith("/") && path.startsWith(prefix))) ? href : "/notifications";
}

export function buildMessage(input: {
  id: string; sender: string; senderId: string; text: string; createdAt: string;
  thread: ConversationThread; attachment?: MessageAttachment;
}): Message {
  return {
    id: input.id, sender: input.sender, senderId: input.senderId, text: input.text.trim(),
    time: "Local demo · just now", createdAt: input.createdAt, readBy: [input.senderId],
    ...(input.thread.kind === "booking" ? { bookingId: input.thread.relatedId } : { applicationId: input.thread.relatedId }),
    ...(input.attachment ? { attachment: input.attachment } : {}),
  };
}
