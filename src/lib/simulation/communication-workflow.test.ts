import { describe, expect, it } from "vitest";
import { initialState, PERSONAS } from "./seed";
import { buildMessage, getConversationThreads, markThreadRead, messagesForThread, safeNoticeHref, validateMessageAttachment } from "./communication-workflow";
import type { Message, Notice, SimulationState } from "./types";

const provider = PERSONAS.find(persona => persona.role === "provider")!;
const hirer = PERSONAS.find(persona => persona.role === "hirer")!;
const state = {
  ...initialState,
  applications: [{ id: "APP-X", requirementId: "REQ-X", providerId: provider.id, providerName: provider.name, message: "Hello, I can help you.", status: "Submitted" as const }],
  requirements: [...initialState.requirements, { id: "REQ-X", title: "Demo task", category: "Home", description: "Task", locality: "Hyderabad", budget: "Flexible", owner: hirer.id, status: "Open" as const, createdAt: "2026-12-05" }],
  messages: [
    { id: "M1", applicationId: "APP-X", sender: provider.name, senderId: provider.id, text: "First", time: "now", createdAt: "2026-12-05T10:00:00Z", readBy: [provider.id] },
    { id: "M2", applicationId: "APP-X", sender: hirer.name, senderId: hirer.id, text: "Second", time: "now", createdAt: "2026-12-05T11:00:00Z", readBy: [hirer.id] },
  ] as Message[],
} as SimulationState;

describe("communication workflow", () => {
  it("shows only conversations belonging to the active participant", () => {
    expect(getConversationThreads(state, provider).map(thread => thread.key)).toEqual(["application:APP-X"]);
    expect(getConversationThreads(state, PERSONAS.find(persona => persona.role === "admin")!)).toHaveLength(1);
    expect(getConversationThreads(state, undefined)).toHaveLength(0);
  });
  it("does not expose another participant's unrelated application thread", () => {
    const otherProvider = PERSONAS.find(persona => persona.role === "provider" && persona.id !== provider.id)!;
    expect(getConversationThreads(state, otherProvider)).toHaveLength(0);
  });
  it("orders threads by latest message and messages chronologically", () => {
    const thread = getConversationThreads(state, provider)[0];
    expect(thread.unreadCount).toBe(1);
    expect(messagesForThread(state.messages, thread).map(message => message.id)).toEqual(["M1", "M2"]);
  });
  it("marks only the selected thread read for the requested persona", () => {
    const thread = getConversationThreads(state, hirer)[0];
    const updated = markThreadRead(state.messages, thread, hirer.id);
    expect(updated.find(message => message.id === "M1")?.readBy).toContain(hirer.id);
    expect(updated.find(message => message.id === "M2")?.readBy).toEqual([hirer.id]);
  });
  it("does not mark messages in a different thread as read", () => {
    const otherMessage: Message = { id: "M-OTHER", bookingId: "BK-OTHER", sender: "Other", senderId: "other", text: "Keep unread", time: "now", readBy: [] };
    const thread = getConversationThreads(state, hirer)[0];
    const updated = markThreadRead([...state.messages, otherMessage], thread, hirer.id);
    expect(updated.find(message => message.id === "M-OTHER")?.readBy).toEqual([]);
  });
  it("creates messages with the correct application or booking context", () => {
    const thread = getConversationThreads(state, provider)[0];
    const message = buildMessage({ id: "M3", sender: provider.name, senderId: provider.id, text: "  Follow up  ", createdAt: "2026-12-05T12:00:00Z", thread });
    expect(message.applicationId).toBe("APP-X");
    expect(message.text).toBe("Follow up");
    expect(message.createdAt).toBe("2026-12-05T12:00:00Z");
  });
  it("accepts images and PDFs within the 2 MB limit", () => {
    expect(validateMessageAttachment({ size: 100, type: "image/png" })).toBe("valid");
    expect(validateMessageAttachment({ size: 100, type: "application/pdf" })).toBe("valid");
    expect(validateMessageAttachment({ size: 2 * 1024 * 1024 + 1, type: "image/png" })).toBe("too-large");
    expect(validateMessageAttachment({ size: 100, type: "text/plain" })).toBe("unsupported-type");
    expect(validateMessageAttachment({ size: 100, type: "image/svg+xml" })).toBe("unsupported-type");
    expect(validateMessageAttachment({ size: 0, type: "image/png" })).toBe("too-large");
    expect(validateMessageAttachment(null)).toBe("missing");
  });
  it("restricts notification links to known internal destinations", () => {
    const notice = (href: string): Notice => ({ id: "N", recipientId: provider.id, title: "Notice", body: "Body", read: false, href });
    expect(safeNoticeHref(notice("/provider/conversations"))).toBe("/provider/conversations");
    expect(safeNoticeHref(notice("/bookings/BK-1"))).toBe("/bookings/BK-1");
    expect(safeNoticeHref(notice("/safety/case"))).toBe("/safety/case");
    expect(safeNoticeHref(notice("https://example.com"))).toBe("/notifications");
    expect(safeNoticeHref(notice("//example.com"))).toBe("/notifications");
    expect(safeNoticeHref(notice("/admin"))).toBe("/notifications");
    expect(safeNoticeHref(notice("/\\\\evil.example"))).toBe("/notifications");
  });
});
