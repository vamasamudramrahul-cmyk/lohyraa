"use client";
import { useMemo, useState } from "react";
import { useSimulation } from "@/lib/simulation/store";
import { SimulationShell } from "./shell";
import { safetyForPersona, trustedContactsForPersona } from "@/lib/simulation/scope";
import { PERSONAS } from "@/lib/simulation/seed";
import { createSafetyRecord, removeTrustedContact, saveTrustedContact } from "@/lib/simulation/safety-workflow";

type SafetyKind = "contacts" | "checkins" | "incidents" | "report";
const emptyContact = { name: "", relationship: "", phone: "", note: "", primary: false };

export function SafetyDemo({ kind }: { kind: SafetyKind }) {
  const { state, activePersona, update } = useSimulation();
  const [detail, setDetail] = useState("");
  const [category, setCategory] = useState("Unsafe interaction");
  const [reportedId, setReportedId] = useState("");
  const [contact, setContact] = useState(emptyContact);
  const [editingId, setEditingId] = useState<string | undefined>();
  const [feedback, setFeedback] = useState("");
  const ownRecords = safetyForPersona(state.safety, activePersona?.id);
  const ownContacts = trustedContactsForPersona(state.safety, activePersona?.id);
  const title = kind === "contacts" ? "Trusted contacts" : kind === "checkins" ? "Manual safety check-in" : kind === "report" ? "Report a concern" : "Incident reporting";

  function saveContact() {
    const result = saveTrustedContact(state.safety, activePersona?.id, contact, new Date().toISOString(), `SAFE-${Date.now()}`, editingId);
    if (!result.ok) { setFeedback(result.reason === "contact-limit" ? "You can save up to three trusted contacts in this demo." : "Please provide a valid contact name and relationship."); return; }
    update(current => ({ ...current, safety: result.value }));
    setContact(emptyContact); setEditingId(undefined); setFeedback("Trusted contact saved in this browser demo.");
  }
  function editContact(record: typeof ownContacts[number]) {
    setEditingId(record.id);
    setContact({ name: record.contactName ?? record.detail, relationship: record.contactRelationship ?? "", phone: record.contactPhone ?? "", note: record.detail, primary: !!record.primary });
    setFeedback("Editing this persona's contact record.");
  }
  function deleteContact(id: string) {
    const result = removeTrustedContact(state.safety, activePersona?.id, id);
    if (!result.ok) { setFeedback("That contact is not available to this persona."); return; }
    update(current => ({ ...current, safety: result.value }));
    if (editingId === id) { setEditingId(undefined); setContact(emptyContact); }
    setFeedback("Contact removed from this browser demo.");
  }
  function addRecord() {
    if (!activePersona) { setFeedback("Choose a demo persona before recording a safety item."); return; }
    const recordKind = kind === "checkins" ? "Manual check-in" : kind === "report" ? "User report" : "Incident report";
    const result = createSafetyRecord(state.safety, activePersona.id, { kind: recordKind, detail, category, reportedAccountId: reportedId }, new Date().toISOString(), `SAFE-${Date.now()}`);
    if (!result.ok) { setFeedback("Enter a description between 1 and 1,000 characters."); return; }
    const isReport = recordKind !== "Manual check-in";
    const createdAt = new Date().toISOString();
    update(current => ({
      ...current,
      safety: result.value,
      notices: isReport ? [{ id: `N-${Date.now()}-admin`, recipientId: "admin_demo_01", title: recordKind === "User report" ? "New safety report" : "New incident report", body: "A fictional safety record was added to the local demo review queue.", read: false, createdAt, href: "/safety/case", relatedType: undefined }, ...current.notices] : current.notices,
    }));
    setDetail(""); setFeedback(isReport ? "Record saved locally and added to the simulated Admin review queue. No response is guaranteed." : "Manual note saved locally. It did not send an alert or confirm anyone's safety.");
  }

  return <SimulationShell title={title}>
    <p className="mb-4 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950">Simulation only. Records are stored in this browser. Trusted contacts are not notified, live location is not tracked, and no emergency response is initiated. Use fictional details only.</p>
    {kind === "contacts" ? <>
      <form onSubmit={event => { event.preventDefault(); saveContact(); }} className="rounded-xl border bg-white p-4">
        <h2 className="font-bold">{editingId ? "Edit trusted contact" : "Add trusted contact"}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">Contact name<input required maxLength={80} value={contact.name} onChange={event => setContact(value => ({ ...value, name: event.target.value }))} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Relationship<input required maxLength={60} value={contact.relationship} onChange={event => setContact(value => ({ ...value, relationship: event.target.value }))} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Phone (optional)<input maxLength={40} value={contact.phone} onChange={event => setContact(value => ({ ...value, phone: event.target.value }))} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-semibold">Note (optional)<input maxLength={500} value={contact.note} onChange={event => setContact(value => ({ ...value, note: event.target.value }))} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
        </div>
        <label className="mt-3 flex items-center gap-2 text-sm"><input type="checkbox" checked={contact.primary} onChange={event => setContact(value => ({ ...value, primary: event.target.checked }))} />Set as primary contact in this demo</label>
        <div className="mt-3 flex flex-wrap gap-2"><button type="submit" disabled={!activePersona || (!editingId && ownContacts.length >= 3)} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-40">{editingId ? "Save changes" : "Add contact"}</button>{editingId && <button type="button" onClick={() => { setEditingId(undefined); setContact(emptyContact); }} className="rounded-lg border px-4 py-2 text-sm">Cancel edit</button>}</div>
        <p className="mt-2 text-xs text-slate-500">Maximum three contacts per persona. Do not enter real or sensitive contact details in this prototype.</p>
      </form>
      <div className="mt-4 space-y-2">{ownContacts.map(record => <article key={record.id} className="rounded-lg border bg-white p-4"><div className="flex flex-wrap items-center justify-between gap-2"><b>{record.contactName ?? record.detail}</b>{record.primary && <span className="rounded-full bg-teal-50 px-2 py-1 text-xs font-bold text-teal-800">Primary</span>}</div><p className="mt-1 text-sm text-slate-600">{record.contactRelationship ?? "Relationship not recorded"}{record.contactPhone ? ` · ${record.contactPhone}` : ""}</p>{record.detail && record.contactName && <p className="mt-1 text-sm text-slate-500">{record.detail}</p>}<div className="mt-3 flex gap-2"><button onClick={() => editContact(record)} className="rounded border px-3 py-2 text-xs font-semibold">Edit</button><button onClick={() => deleteContact(record.id)} className="rounded border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">Remove</button></div></article>)}{ownContacts.length === 0 && <p className="rounded-lg border bg-white p-4 text-sm text-slate-500">No trusted contacts recorded for this persona.</p>}</div>
    </> : <>
      {kind === "report" && <div className="mb-3 rounded-xl border bg-white p-4"><label className="block text-sm font-bold">Concern category<select value={category} onChange={event => setCategory(event.target.value)} className="mt-2 w-full rounded-lg border p-3"><option>Unsafe interaction</option><option>Harassment or inappropriate conduct</option><option>Misleading profile information</option><option>Privacy concern</option><option>Other concern</option></select></label><label className="mt-3 block text-sm font-bold">Reported demo account (optional)<select value={reportedId} onChange={event => setReportedId(event.target.value)} className="mt-2 w-full rounded-lg border p-3"><option value="">Not specified</option>{PERSONAS.filter(persona => persona.role !== "admin").map(persona => <option key={persona.id} value={persona.id}>{persona.name} · {persona.role}</option>)}</select></label></div>}
      <div className="rounded-xl border bg-white p-4"><label className="block text-sm font-bold">{kind === "checkins" ? "Check-in note" : "Description (fictional details only)"}<textarea value={detail} onChange={event => setDetail(event.target.value)} maxLength={1000} rows={4} className="mt-2 w-full rounded-lg border p-3 font-normal" /></label><button disabled={!activePersona || !detail.trim()} onClick={addRecord} className="mt-3 rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-40">{kind === "checkins" ? "Save manual note" : "Submit local demo record"}</button></div>
      <div className="mt-4 space-y-2">{ownRecords.filter(record => kind === "checkins" ? record.kind === "Manual check-in" : kind === "report" ? record.kind === "User report" : record.kind === "Incident report").map(record => <article key={record.id} className="rounded-lg border bg-white p-3"><div className="flex flex-wrap items-center justify-between gap-2"><b className="text-sm">{record.kind}</b>{record.reviewStatus && <span className="text-xs text-slate-500">{record.reviewStatus === "Reviewed" ? "Admin review recorded" : "Awaiting simulated review"}</span>}</div><p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{record.detail}</p><p className="mt-1 text-xs text-slate-400">{new Date(record.time).toLocaleString()}</p></article>)}{ownRecords.filter(record => kind === "checkins" ? record.kind === "Manual check-in" : kind === "report" ? record.kind === "User report" : record.kind === "Incident report").length === 0 && <p className="rounded-lg border bg-white p-4 text-sm text-slate-500">No records for this persona yet.</p>}</div>
    </>}
    {feedback && <p role="status" className="mt-3 rounded-lg bg-slate-100 p-3 text-sm">{feedback}</p>}
  </SimulationShell>;
}

export function SafetyHistory() {
  const { state, activePersona } = useSimulation();
  const records = useMemo(() => state.safety.filter(record => activePersona?.role === "admin" ? record.kind === "Incident report" || record.kind === "User report" : record.ownerId === activePersona?.id), [state.safety, activePersona]);
  return <SimulationShell title="Safety history"><p className="mb-4 text-sm text-slate-600">Fictional records saved in this browser. Provider and Hirer views show only their own records. Admin history is limited to report and incident review items; trusted-contact details are not included.</p><div className="space-y-2">{records.map(record => <article key={record.id} className="rounded-lg border bg-white p-3"><div className="flex flex-wrap justify-between gap-2"><b className="text-sm">{record.kind}</b>{record.reviewStatus && <span className="text-xs text-slate-500">{record.reviewStatus === "Reviewed" ? "Reviewed" : "Open"}</span>}</div><p className="mt-1 text-sm text-slate-600">{record.detail}</p><p className="mt-1 text-xs text-slate-400">{new Date(record.time).toLocaleString()}</p></article>)}{records.length === 0 && <p className="rounded-lg border bg-white p-4 text-sm text-slate-500">No safety records for this persona yet.</p>}</div></SimulationShell>;
}
