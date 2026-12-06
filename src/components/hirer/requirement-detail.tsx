"use client";

import Link from "next/link";
import { useState } from "react";
import { useSimulation } from "@/lib/simulation/store";
import { shortlistRequirementApplication } from "@/lib/simulation/application-workflow";
import { createBookingFromShortlistedApplication } from "@/lib/simulation/application-booking";
import { canViewHirerRequirement } from "@/lib/simulation/requirement-workflow";

export function RequirementDetail() {
  const { state, activePersona, update, ready } = useSimulation();
  const id = typeof window !== "undefined" ? window.location.pathname.split("/").pop() : "";
  const req = state.requirements.find(item => item.id === id);
  const apps = state.applications.filter(item => item.requirementId === id);
  const canView = canViewHirerRequirement(state, activePersona, req);
  const canManage = canView;
  const [proposalFor, setProposalFor] = useState<string | null>(null);
  const [date, setDate] = useState("2026-12-10");
  const [start, setStart] = useState("10:00");
  const [end, setEnd] = useState("11:00");
  const [price, setPrice] = useState("500");
  const [notes, setNotes] = useState("Initial proposal for discussion");
  const [notice, setNotice] = useState("");

  function shortlist(appId: string) {
    if (!activePersona || !canManage) return;
    update(current => shortlistRequirementApplication(current, appId, activePersona.id));
  }

  function createProposal(appId: string) {
    if (!activePersona || activePersona.role !== "hirer" || !req) return;
    const proposal = { date, start, end, price: Number(price), notes };
    const next = createBookingFromShortlistedApplication(state, appId, activePersona.id, proposal);
    if (next === state) {
      setNotice("Proposal was not created. Check ownership, application status, schedule and whether a proposal already exists.");
      return;
    }
    update(() => next);
    setNotice("Unconfirmed booking proposal created. Both participants must approve proposal v1.");
    setProposalFor(null);
  }

  if (!ready) return <main className="min-h-screen p-5" role="status">Restoring Hirer workspace…</main>;
  return <main className="mx-auto max-w-4xl p-5">
    <Link href="/hirer/requirements" className="text-sm font-bold text-teal-700">← Requirements</Link>
    {req && canView ? <>
      <h1 className="mt-5 text-3xl font-black">{req.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{req.category} · {req.locality} · {req.budget} · {req.status}</p>
      {req.status === "Draft" && <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">This workbook requirement is still Draft. It is not available for Provider applications until it has been reviewed and marked Ready to Match.</p>}
      <p className="mt-3 text-sm font-semibold text-slate-700">{req.serviceName}</p>
      <p className="mt-2 text-sm leading-6 text-slate-700">{req.description}</p>
      <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 text-sm sm:grid-cols-2">{req.quantityOrScope && <p><b>Scope:</b> {req.quantityOrScope}</p>}{req.serviceMode && <p><b>Service mode:</b> {req.serviceMode}</p>}{req.frequency && <p><b>Frequency:</b> {req.frequency}</p>}{req.urgency && <p><b>Urgency:</b> {req.urgency}</p>}{req.budgetRange && <p><b>Illustrative budget:</b> {req.budget} ({req.budgetRange.flexibility ?? "flexibility not stated"})</p>}{req.languages?.length ? <p><b>Languages:</b> {[...new Set(req.languages)].join(", ")}</p> : null}{req.languagePreferences?.length ? <p className="sm:col-span-2"><b>Language preference levels:</b> {req.languagePreferences.map(item => `${item.language} (${item.level})`).join(", ")}</p> : null}</div>
      {req.availability?.length ? <section className="mt-6"><h2 className="text-lg font-bold">Preferred availability</h2><div className="mt-2 grid gap-2 sm:grid-cols-2">{req.availability.map((slot,index)=><p key={`${slot.day}-${index}`} className="rounded-lg border p-3 text-sm">{slot.day} · {slot.timeRange}{slot.start && slot.end ? ` · ${slot.start}–${slot.end}` : ""}{slot.flexible ? " · Flexible" : ""}{slot.notes ? <span className="mt-1 block text-xs text-slate-500">{slot.notes}</span> : null}</p>)}</div></section> : null}
      {req.preferences?.length ? <section className="mt-6"><h2 className="text-lg font-bold">Service preferences</h2><ul className="mt-2 space-y-2">{req.preferences.map((pref,index)=><li key={`${pref.type}-${index}`} className="rounded-lg border p-3 text-sm"><b>{pref.type}</b> · {pref.value}{pref.importance ? <span className="ml-2 text-xs text-slate-500">{pref.importance}</span> : null}</li>)}</ul></section> : null}
      {req.additionalNotes && <p className="mt-4 text-sm text-slate-600"><b>Additional notes:</b> {req.additionalNotes}</p>}
      <h2 className="mt-7 text-xl font-bold">Applications ({apps.length})</h2>
      <div className="mt-3 space-y-3">{apps.map(app => {
        const linkedBooking = state.bookings.find(item => item.applicationId === app.id);
        return <article key={app.id} className="rounded-xl border bg-white p-4">
          <b>{app.providerName}</b><p className="mt-2 text-sm text-slate-600">{app.message}</p>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-500">Application {app.id} · {app.status}</span>
            {app.status !== "Shortlisted" && app.status !== "Declined" && <button disabled={!canManage || req.status !== "Open"} onClick={() => shortlist(app.id)} className="rounded-lg bg-teal-700 px-3 py-2 text-xs font-bold text-white disabled:opacity-40">Shortlist applicant</button>}
          </div>
          {app.status === "Shortlisted" && <div className="mt-3 rounded-lg bg-teal-50 p-3 text-sm">
            <p className="font-semibold text-teal-800">Shortlisted · Continue discussion in the application conversation.</p>
            {linkedBooking ? <p className="mt-2 text-xs text-slate-700">Booking proposal {linkedBooking.id} · {linkedBooking.status} · Provider and Hirer approvals pending or in progress. <Link className="font-semibold underline" href={`/hirer/bookings?booking=${encodeURIComponent(linkedBooking.id)}`}>Open booking workspace</Link></p> : activePersona?.role === "hirer" && activePersona.id === req.owner ? <button onClick={() => setProposalFor(proposalFor === app.id ? null : app.id)} className="mt-2 rounded-lg border border-teal-700 px-3 py-2 text-xs font-bold text-teal-800">Create separate booking proposal</button> : <p className="mt-2 text-xs text-slate-600">The requirement owner can create a separate booking proposal after discussion.</p>}
            {proposalFor === app.id && !linkedBooking && <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <label className="text-xs">Proposed date<input type="date" value={date} onChange={event => setDate(event.target.value)} className="mt-1 w-full rounded border p-2" /></label>
              <label className="text-xs">Proposed price (₹)<input type="number" min="1" value={price} onChange={event => setPrice(event.target.value)} className="mt-1 w-full rounded border p-2" /></label>
              <label className="text-xs">Start time<input type="time" value={start} onChange={event => setStart(event.target.value)} className="mt-1 w-full rounded border p-2" /></label>
              <label className="text-xs">End time<input type="time" value={end} onChange={event => setEnd(event.target.value)} className="mt-1 w-full rounded border p-2" /></label>
              <label className="text-xs sm:col-span-2">Proposal notes<input value={notes} onChange={event => setNotes(event.target.value)} className="mt-1 w-full rounded border p-2" /></label>
              <div className="flex flex-wrap gap-2 sm:col-span-2"><button disabled={!date || end <= start || Number(price) <= 0 || !notes.trim()} onClick={() => createProposal(app.id)} className="rounded-lg bg-teal-700 px-3 py-2 text-xs font-bold text-white disabled:opacity-40">Create unconfirmed proposal</button><button onClick={() => setProposalFor(null)} className="rounded-lg border px-3 py-2 text-xs">Cancel</button></div>
              <p className="text-xs text-slate-600 sm:col-span-2">Creating a proposal does not approve it. The Provider and Hirer must separately approve the same latest version before the booking is confirmed.</p>
            </div>}
          </div>}
        </article>;
      })}</div>
      {notice && <p role="status" className="mt-4 rounded-lg bg-slate-100 p-3 text-sm">{notice}</p>}
      {!canManage && <p className="mt-5 text-xs text-amber-800">Only the requirement owner or demo moderator can shortlist an applicant.</p>}{req.status === "Draft" && <p className="mt-3 text-xs text-amber-800">Shortlisting is disabled while this requirement remains Draft.</p>}
      <p className="mt-5 text-xs text-slate-500">Shortlisting does not create a booking. A separately created proposal remains unconfirmed until both participants approve the same version.</p>
    </> : <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{req ? "This requirement and its applicant information are available only to its owning Hirer persona or the demo moderator." : "Requirement not found in this browser's demo data."} <Link className="ml-1 font-bold underline" href="/hirer/requirements">Return to requirements</Link></div>}
  </main>;
}
