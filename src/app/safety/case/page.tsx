"use client";
import Link from "next/link";
import { useSimulation } from "@/lib/simulation/store";
import { SimulationShell } from "@/components/simulation/shell";

export default function Page() {
  const { state, activePersona } = useSimulation();
  const isAdmin = activePersona?.role === "admin";
  const safetyReports = state.safety.filter(record =>
    (record.kind === "Incident report" || record.kind === "User report") &&
    (isAdmin || record.ownerId === activePersona?.id)
  );
  const bookingCases = state.disputeCases.filter(item =>
    isAdmin || item.openedBy === activePersona?.id || item.respondentId === activePersona?.id
  );

  return <SimulationShell title="Safety & case tracking">
    <p className="mb-4 text-sm text-slate-600">Review simulated safety reports and booking-linked cases available to the active demo persona. These records are not formal investigations or guaranteed dispute resolution.</p>
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-lg font-bold">Booking-linked cases</h2><span className="text-xs text-slate-500">{bookingCases.length} records</span></div>
      <div className="space-y-3">
        {bookingCases.map(item => <article key={item.id} className="rounded-xl border bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2"><b>{item.id} · {item.bookingId}</b><span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold">{item.status}</span></div>
          <p className="mt-2 text-sm font-medium">{item.category}</p><p className="mt-1 whitespace-pre-wrap text-sm text-slate-600">{item.description}</p>
          <p className="mt-2 text-xs text-slate-500">Opened {new Date(item.createdAt).toLocaleString()} · Updated {new Date(item.updatedAt).toLocaleString()}</p>
          <p className="mt-1 text-xs text-slate-500">{isAdmin ? `Opened by ${item.openedBy} · Respondent ${item.respondentId}` : item.openedBy === activePersona?.id ? "You opened this case" : "You are the other booking participant"}</p>
        </article>)}
        {bookingCases.length === 0 && <p className="rounded-lg border bg-white p-4 text-sm text-slate-500">No booking-linked cases are available for this persona.</p>}
      </div>
    </section>
    <section>
      <div className="mb-3 flex items-center justify-between gap-3"><h2 className="text-lg font-bold">Safety reports</h2><span className="text-xs text-slate-500">{safetyReports.length} records</span></div>
      <div className="space-y-3">
        {safetyReports.map(record => <article key={record.id} className="rounded-xl border bg-white p-4"><div className="flex flex-wrap items-center justify-between gap-2"><b>{record.kind} · {record.id}</b><span className="text-xs text-slate-500">{record.reviewStatus === "Reviewed" ? "Admin review recorded" : "Recorded"}</span></div><p className="mt-2 whitespace-pre-wrap text-sm text-slate-600">{record.detail}</p><p className="mt-2 text-xs text-slate-500">{new Date(record.time).toLocaleString()}</p></article>)}
        {safetyReports.length === 0 && <p className="rounded-lg border bg-white p-4 text-sm text-slate-500">No safety reports are available for this persona.</p>}
      </div>
    </section>
    <nav className="mt-6 flex flex-wrap gap-3 text-sm"><Link className="font-semibold text-teal-700 underline" href="/safety/report">Report a concern</Link><Link className="font-semibold text-teal-700 underline" href="/safety/incidents">Record an incident</Link><Link className="font-semibold text-teal-700 underline" href="/safety/history">Safety history</Link></nav>
  </SimulationShell>;
}
