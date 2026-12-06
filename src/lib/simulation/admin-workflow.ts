import type { Message, MessageAttachment, MessageReport } from "./types";

export type MessageReportQueueFilter = "All" | "Open" | "Reviewed";

export type ReportedMessageEvidence = {
  messageId: string;
  sender: string;
  senderId?: string;
  text: string;
  createdAt?: string;
  contextLabel: string;
  attachment?: Pick<MessageAttachment, "name" | "type" | "size">;
};

/**
 * Returns evidence only for the exact message referenced by a participant report.
 * It intentionally omits attachment data URLs and never exposes unrelated thread content.
 */
export function getReportedMessageEvidence(
  report: MessageReport,
  messages: Message[],
): ReportedMessageEvidence | undefined {
  const message = messages.find(item => item.id === report.messageId);
  if (!message) return undefined;
  const contextLabel = message.bookingId
    ? `Booking ${message.bookingId}`
    : message.applicationId
      ? `Application ${message.applicationId}`
      : "Conversation context unavailable";
  return {
    messageId: message.id,
    sender: message.sender,
    ...(message.senderId ? { senderId: message.senderId } : {}),
    text: message.text,
    ...(message.createdAt ? { createdAt: message.createdAt } : {}),
    contextLabel,
    ...(message.attachment ? {
      attachment: {
        name: message.attachment.name,
        type: message.attachment.type,
        size: message.attachment.size,
      },
    } : {}),
  };
}

/** Filters only report records; a message becomes visible in the Admin queue only via its report. */
export function filterMessageReportQueue(
  reports: MessageReport[],
  messages: Message[],
  filter: MessageReportQueueFilter = "All",
  query = "",
): MessageReport[] {
  const normalizedQuery = query.trim().toLocaleLowerCase();
  return reports
    .filter(report => filter === "All" || report.status === filter)
    .filter(report => {
      if (!normalizedQuery) return true;
      const evidence = getReportedMessageEvidence(report, messages);
      return [
        report.id,
        report.messageId,
        report.reporterId,
        report.reportedUserId,
        report.reason,
        evidence?.text ?? "",
        evidence?.contextLabel ?? "",
      ].some(value => value.toLocaleLowerCase().includes(normalizedQuery));
    })
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}
