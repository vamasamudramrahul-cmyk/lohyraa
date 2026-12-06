"use client";

import Link from "next/link";
import { SimulationShell } from "@/components/simulation/shell";
import { useSimulation } from "@/lib/simulation/store";
import { safetyForPersona, trustedContactsForPersona } from "@/lib/simulation/scope";

const sections = [
  { title: "Trusted contacts", description: "Maintain up to three fictional trusted contacts, including one primary contact.", href: "/safety/contacts", action: "Manage contacts" },
  { title: "Manual check-ins", description: "Create a manual check-in note in this browser-based demonstration.", href: "/safety/checkins", action: "Open check-ins" },
  { title: "Report a concern", description: "Record a concern about a demo interaction or account for the simulated Admin queue.", href: "/safety/report", action: "Report concern" },
  { title: "Incident report", description: "Record a fictional incident report for review in the demonstration.", href: "/safety/incidents", action: "Record incident" },
  { title: "Safety history", description: "Review safety records associated with the active demo persona.", href: "/safety/history", action: "View history" },
  { title: "Case tracking", description: "Review the simulated status of linked safety and booking cases.", href: "/safety/case", action: "View cases" },
  { title: "Guidelines & resources", description: "Read practical safety guidance and understand the limits of this demo.", href: "/safety/guidelines", action: "Read guidelines" },
  { title: "Restrictions & account protection", description: "View informational guidance about simulated restrictions and protective controls.", href: "/safety/restrictions", action: "View information" },
  { title: "Emergency assistance information", description: "Read emergency guidance. This demonstration cannot contact responders or dispatch assistance.", href: "/safety/sos", action: "Open emergency information" },
];

export function SafetyCentre() {
  const { state, activePersona } = useSimulation();
  const ownRecords = safetyForPersona(state.safety, activePersona?.id);
  const contacts = trustedContactsForPersona(state.safety, activePersona?.id);
  const reports = ownRecords.filter(record => record.kind === "User report" || record.kind === "Incident report");
  const checkins = ownRecords.filter(record => record.kind === "Manual check-in");
  return <SimulationShell title="Safety Centre">
    <section className="mb-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"><b>Important limitation</b><p className="mt-1">All controls here are simulations. They do not notify trusted contacts, share live location, contact emergency services, or guarantee a response. If you are in immediate danger, contact local emergency services directly.</p></section>
    <section aria-label="Your local safety records" className="mb-5 grid gap-3 sm:grid-cols-3">
      {[["Trusted contacts", contacts.length, "of 3"], ["Manual notes", checkins.length, "saved locally"], ["Reports & incidents", reports.length, "local records"]].map(([label, count, suffix]) => <div key={String(label)} className="rounded-xl border bg-white p-4"><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-1 text-2xl font-black">{count}<span className="ml-1 text-xs font-normal text-slate-500">{suffix}</span></p></div>)}
    </section>
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">{sections.map(section => <article key={section.href} className="flex flex-col rounded-2xl border bg-white p-5 shadow-sm"><h2 className="text-lg font-bold">{section.title}</h2><p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{section.description}</p><Link href={section.href} className="mt-4 inline-flex w-fit items-center rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800">{section.action}</Link></article>)}</div>
  </SimulationShell>;
}
