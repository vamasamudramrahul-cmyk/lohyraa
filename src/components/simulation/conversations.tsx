"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSimulation } from "@/lib/simulation/store";
import { SimulationShell } from "./shell";
import { buildMessage, getConversationThreads, markThreadRead, messagesForThread, validateMessageAttachment, } from "@/lib/simulation/communication-workflow";

type ConversationFilter = "all" | "application" | "booking" | "attachments" | "controls";
export function ConversationsDemo({ filter = "all" }: { filter?: ConversationFilter }) {
  const { state, activePersona, update, persistenceStatus } = useSimulation();
  const [threadKey, setThreadKey] = useState("");
  const [draft, setDraft] = useState("");
  const [attachment, setAttachment] = useState<{ name: string; type: "image" | "application/pdf"; dataUrl: string; size: number } | undefined>();
  const [attachmentError, setAttachmentError] = useState("");
  const [reporting, setReporting] = useState<string | null>(null);
  const [reason, setReason] = useState("Inappropriate or abusive content");

  const allThreads = useMemo(() => getConversationThreads(state, activePersona), [state, activePersona]);
  const threads = useMemo(() => allThreads.filter(thread => {
    if (filter === "application") return thread.kind === "application";
    if (filter === "booking") return thread.kind === "booking";
    return true;
  }), [allThreads, filter]);
  const selected = threads.find(thread => thread.key === threadKey) ?? threads[0];
  const threadMessages = useMemo(() => messagesForThread(state.messages, selected), [state.messages, selected]);

  function send() {
    if (!activePersona || activePersona.role === "admin" || !selected || (!draft.trim() && !attachment)) return;
    const now = new Date().toISOString();
    const message = buildMessage({ id: `MSG-${Date.now()}`, sender: activePersona.name, senderId: activePersona.id, text: draft, createdAt: now, thread: selected, attachment });
    const notice = {
      id: `N-${Date.now()}-${selected.peerId}`, recipientId: selected.peerId, title: "New message",
      body: `A participant sent you a message in your ${selected.kind} conversation.`, read: false,
      createdAt: now, href: selected.kind === "booking" ? "/communications/booking" : "/communications/application",
      relatedType: "conversation" as const, relatedId: selected.relatedId,
    };
    update(current => ({ ...current, messages: [...current.messages, message], notices: [notice, ...current.notices] }));
    setDraft(""); setAttachment(undefined); setAttachmentError("");
  }

  function markRead() {
    if (!activePersona || !selected || activePersona.role === "admin") return;
    update(current => ({ ...current, messages: markThreadRead(current.messages, selected, activePersona.id) }));
  }

  function chooseAttachment(file?: File) {
    setAttachmentError("");
    if (!file) return;
    const validation = validateMessageAttachment(file);
    if (validation !== "valid") {
      setAttachmentError(validation === "too-large" ? "Choose a non-empty file no larger than 2 MB." : "Only JPEG, PNG, WEBP, GIF images and PDF files are supported.");
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => setAttachmentError("The selected file could not be read. Try another file.");
    reader.onload = () => setAttachment({ name: file.name, type: file.type === "application/pdf" ? "application/pdf" : "image", dataUrl: String(reader.result), size: file.size });
    reader.readAsDataURL(file);
  }

  function submitReport(messageId: string) {
    if (!activePersona || activePersona.role === "admin") return;
    const message = state.messages.find(item => item.id === messageId);
    if (!message || !message.senderId || message.senderId === activePersona.id || !threadMessages.some(item => item.id === messageId) || !reason.trim()) return;
    update(current => {
      if (current.messageReports.some(report => report.messageId === messageId && report.reporterId === activePersona.id)) return current;
      return { ...current, messageReports: [...current.messageReports, { id: `MR-${Date.now()}`, messageId, reporterId: activePersona.id, reportedUserId: message.senderId!, reason: reason.trim(), createdAt: new Date().toISOString(), status: "Open" }] };
    });
    setReporting(null);
  }

  const title = filter === "application" ? "Application conversations" : filter === "booking" ? "Booking conversations" : filter === "attachments" ? "Conversation attachments" : filter === "controls" ? "Communication controls" : "Conversations";
  return <SimulationShell title={title}>
    <p className="mb-4 text-sm text-slate-600">Messages and attachments are fictional and stored only in this browser. Nothing is delivered externally or in real time. Threads are derived from the same shared application and booking records. Admin demonstration view is read-only.</p>
    <nav aria-label="Communication sections" className="mb-4 flex flex-wrap gap-2 text-sm font-semibold">{[["All conversations", "/communications"], ["Applications", "/communications/application"], ["Bookings", "/communications/booking"], ["Attachments", "/communications/attachments"], ["Controls", "/communications/controls"]].map(([label, href]) => <Link key={href} href={href} aria-current={(filter === "all" && href === "/communications") || (filter === "application" && href.endsWith("/application")) || (filter === "booking" && href.endsWith("/booking")) || (filter === "attachments" && href.endsWith("/attachments")) || (filter === "controls" && href.endsWith("/controls")) ? "page" : undefined} className="rounded-lg border px-3 py-2 text-teal-800">{label}</Link>)}</nav>
    {filter === "attachments" && <p className="mb-3 rounded-lg border bg-white p-3 text-sm text-slate-600">Select a conversation below to review its existing files or attach a supported image/PDF to a new local demo message.</p>}
    {filter === "controls" && <section className="mb-4 rounded-xl border bg-white p-4"><h2 className="font-bold">Demo communication rules</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600"><li>Only the Provider and Hirer attached to an application or booking can participate.</li><li>Admin can inspect available demo threads but cannot send or mark participant messages read.</li><li>Attachments: JPEG, PNG, WEBP, GIF or PDF; maximum 2 MB per file.</li><li>Report actions create a local moderation record only; no external escalation is sent.</li><li>Local browser storage may be limited; a persistence warning is shown by the application shell.</li></ul></section>}
    {persistenceStatus === "unavailable" && <p role="alert" className="mb-3 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">Browser storage is unavailable. Changes may not persist after this session.</p>}
    {selected ? <>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><label className="text-sm font-semibold" htmlFor="conversation-select">Select conversation</label><span className="text-xs text-slate-500">{threads.length} available thread{threads.length === 1 ? "" : "s"}</span></div>
      <select id="conversation-select" aria-label="Conversation" value={selected.key} onChange={event => setThreadKey(event.target.value)} className="mb-4 w-full rounded-lg border p-2">{threads.map(thread => <option key={thread.key} value={thread.key}>{thread.label}{thread.unreadCount ? ` · ${thread.unreadCount} unread` : ""}</option>)}</select>
      <div className="space-y-3 rounded-xl border bg-white p-4" aria-live="polite">
        {threadMessages.map(message => <article key={message.id} className="rounded-lg bg-slate-50 p-3">
          <div className="flex items-center justify-between gap-2"><b className="text-sm">{message.sender}</b>{activePersona?.role !== "admin" && message.senderId !== activePersona?.id && <button className="text-xs text-rose-700 underline" onClick={() => setReporting(message.id)}>Report</button>}</div>
          {message.text && <p className="mt-1 whitespace-pre-wrap text-sm">{message.text}</p>}
          {message.attachment && <div className="mt-2 text-sm"><a className="underline" href={message.attachment.dataUrl} download={message.attachment.name}>{message.attachment.name}</a><span className="ml-2 text-xs text-slate-500">({Math.ceil(message.attachment.size / 1024)} KB)</span>{message.attachment.type === "image" && <img src={message.attachment.dataUrl} alt={message.attachment.name} className="mt-2 max-h-48 rounded-lg" />}</div>}
          <p className="mt-1 text-xs text-slate-400">{message.time} · {(message.readBy?.length ?? 0) > 1 ? "Read by both participants" : "Sent · awaiting recipient read"}</p>
          {reporting === message.id && <div className="mt-2 flex flex-wrap gap-2"><select aria-label="Report reason" className="rounded border p-2 text-sm" value={reason} onChange={event => setReason(event.target.value)}><option>Inappropriate or abusive content</option><option>Spam or misleading message</option><option>Privacy concern</option><option>Other safety concern</option></select><button onClick={() => submitReport(message.id)} className="rounded bg-rose-700 px-3 py-2 text-xs font-semibold text-white">Submit local report</button><button onClick={() => setReporting(null)} className="rounded border px-3 py-2 text-xs">Cancel</button></div>}
        </article>)}
        {threadMessages.length === 0 && <p className="text-sm text-slate-500">No messages in this fictional conversation yet.</p>}
      </div>
      <div className="mt-3 flex flex-wrap gap-2"><button onClick={markRead} disabled={activePersona?.role === "admin" || threadMessages.every(message => (message.readBy ?? []).includes(activePersona?.id ?? ""))} className="rounded-lg border px-3 py-2 text-sm disabled:opacity-40">Mark conversation read</button></div>
      {activePersona?.role !== "admin" && <div className="mt-3 space-y-2 rounded-xl border bg-white p-4"><label htmlFor="message-draft" className="text-sm font-bold">New local demo message</label><textarea id="message-draft" value={draft} onChange={event => setDraft(event.target.value)} placeholder="Write a demo message" className="w-full rounded-lg border p-3" rows={3}/><div className="flex flex-wrap items-center gap-2"><label className="cursor-pointer rounded-lg border px-3 py-2 text-sm">Attach image or PDF<input type="file" accept="image/jpeg,image/png,image/webp,image/gif,application/pdf" className="sr-only" onChange={event => { chooseAttachment(event.target.files?.[0]); event.currentTarget.value = ""; }}/></label>{attachment && <span className="text-xs text-slate-600">{attachment.name} <button onClick={() => setAttachment(undefined)} className="underline">Remove</button></span>}<button disabled={!draft.trim() && !attachment} onClick={send} className="ml-auto rounded-lg bg-teal-700 px-4 py-2 font-bold text-white disabled:opacity-40">Send locally</button></div>{attachmentError && <p role="alert" className="text-sm text-rose-700">{attachmentError}</p>}<p className="text-xs text-slate-500">Files are stored as local browser data (maximum 2 MB each). Avoid sensitive documents. If browser storage is full, persistence may fail.</p></div>}
      {activePersona?.role === "admin" && <p className="mt-2 text-xs text-amber-800">Moderator view is read-only. Message reports are recorded in the shared simulation state; this does not imply review or enforcement.</p>}
    </> : <div className="rounded-xl border bg-white p-5 text-sm text-slate-600">No conversations are available to this persona. A thread appears when the active Provider or Hirer has an associated application or booking.</div>}
  </SimulationShell>;
}
