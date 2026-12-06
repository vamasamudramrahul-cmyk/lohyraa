import Link from "next/link";
import { SimulationShell } from "@/components/simulation/shell";

const guidance = [
  {
    title: "Before agreeing to a service",
    points: [
      "Read the provider or hirer profile and service details carefully.",
      "Confirm the service scope, price, timing and meeting arrangements in the conversation before accepting a proposal.",
      "If important details are unclear or inconsistent, pause and ask for clarification.",
    ],
  },
  {
    title: "When arranging an in-person meeting",
    points: [
      "Choose a location and time that you consider safe and appropriate for the service.",
      "Consider telling someone you trust where you are going and when you expect to check in.",
      "If the arrangements change unexpectedly or you feel uncomfortable, pause the interaction and reassess your plans.",
    ],
  },
  {
    title: "Protect personal information",
    points: [
      "Share only information needed to coordinate the service.",
      "Avoid posting identity documents, financial credentials, passwords or one-time passcodes in messages or profile content.",
      "Use the platform conversation for service-related details where available, and be cautious with requests to move elsewhere.",
    ],
  },
  {
    title: "If something concerns you",
    points: [
      "Keep a factual note of relevant details for your own records.",
      "Use the demo report or incident screens to record fictional examples for this simulation.",
      "For a real-world emergency or immediate danger, do not rely on this demonstration; contact local emergency services directly.",
    ],
  },
];

export function SafetyGuidelines() {
  return <SimulationShell title="Safety Guidelines & Resources">
    <p className="mb-5 max-w-3xl text-sm leading-6 text-slate-600">General reminders for planning local service interactions. These are informational suggestions, not a guarantee of safety or a substitute for your own judgement.</p>
    <div className="grid gap-4 md:grid-cols-2">
      {guidance.map(section => <section key={section.title} className="rounded-2xl border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-bold">{section.title}</h2>
        <ul className="mt-3 space-y-3">{section.points.map(point => <li key={point} className="flex gap-3 text-sm leading-6 text-slate-700"><span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-700" />{point}</li>)}</ul>
      </section>)}
    </div>
    <nav aria-label="Safety resources" className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
      <Link className="rounded-lg bg-teal-700 px-4 py-2 text-white" href="/safety/contacts">Trusted contacts</Link>
      <Link className="rounded-lg border border-slate-300 px-4 py-2" href="/safety/report">Report a concern</Link>
      <Link className="rounded-lg border border-slate-300 px-4 py-2" href="/safety/sos">Emergency information</Link>
    </nav>
  </SimulationShell>;
}

export function SafetyRestrictionsInfo() {
  return <SimulationShell title="Restrictions & Account Protection">
    <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950">
      <h2 className="font-bold">Informational screen only</h2>
      <p className="mt-1">This MVP does not implement live account restrictions, blocking controls, enforcement decisions or a formal appeal workflow. This page does not show or change an individual account's restriction status.</p>
    </section>
    <div className="mt-4 grid gap-4 md:grid-cols-2">
      <section className="rounded-2xl border bg-white p-5">
        <h2 className="text-lg font-bold">What is available in this demo</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
          <li>Users can record a concern about a fictional demo interaction.</li>
          <li>Submitted demo reports can appear in the simulated Admin safety review queue.</li>
          <li>Existing case records can display their current demonstration status.</li>
        </ul>
      </section>
      <section className="rounded-2xl border bg-white p-5">
        <h2 className="text-lg font-bold">What is not available</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
          <li>No live profile block or account restriction action is provided here.</li>
          <li>No automatic account suspension or enforcement decision is made.</li>
          <li>No formal appeal submission or appeal outcome is represented.</li>
          <li>No real-world investigation or guaranteed resolution is provided.</li>
        </ul>
      </section>
    </div>
    <Link href="/safety/report" className="mt-5 inline-flex rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white">Open demo report form</Link>
  </SimulationShell>;
}

export function EmergencyAssistanceInfo() {
  return <SimulationShell title="Emergency Assistance Information">
    <section className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-950">
      <p className="text-xs font-bold uppercase tracking-widest">Immediate danger</p>
      <h2 className="mt-2 text-2xl font-black">Call 112 in India</h2>
      <p className="mt-2 text-sm leading-6">112 is India's pan-India emergency response number. If you are in immediate danger, contact emergency services directly and move to a safer place if you can do so safely.</p>
    </section>
    <section className="mt-4 rounded-2xl border bg-white p-5">
      <h2 className="text-lg font-bold">Important limitations of this demonstration</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700">
        <li>The SOS and safety screens do not place calls or contact responders.</li>
        <li>No live location is shared and no continuous tracking takes place.</li>
        <li>Trusted contacts are not notified by this demo.</li>
        <li>No emergency response or response time is guaranteed.</li>
      </ul>
    </section>
    <Link href="/safety" className="mt-5 inline-flex rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold">Return to Safety Centre</Link>
  </SimulationShell>;
}

export function SafetyTrustOverview() {
  return <SimulationShell title="Safety & Trust">
    <p className="mb-5 max-w-3xl text-sm leading-6 text-slate-600">This page describes the safety-related features represented in the LOHYRA simulation MVP. The controls create local demonstration records; they are not operational safety services.</p>
    <div className="grid gap-4 md:grid-cols-2">
      <section className="rounded-2xl border bg-white p-5"><h2 className="text-lg font-bold">Available in this demonstration</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-700"><li>Persona-owned trusted-contact records, with a maximum of three and one primary contact.</li><li>Manual check-in notes stored locally in this browser.</li><li>Local concern and incident reports that can appear in the simulated Admin review queue.</li><li>Persona-scoped safety history and booking-linked case information.</li><li>Informational safety guidance and emergency assistance limitations.</li></ul></section>
      <section className="rounded-2xl border border-amber-200 bg-amber-50 p-5"><h2 className="text-lg font-bold text-amber-950">Important boundaries</h2><ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-amber-950"><li>No identity verification or background checks are performed.</li><li>No trusted contact is called or notified.</li><li>No live location sharing, continuous monitoring or emergency dispatch occurs.</li><li>Admin review records do not verify allegations or enforce account restrictions.</li><li>No formal appeal, guaranteed investigation or resolution workflow is provided.</li></ul></section>
    </div>
    <nav aria-label="Safety resources" className="mt-5 flex flex-wrap gap-3 text-sm font-semibold"><Link className="rounded-lg bg-teal-700 px-4 py-2 text-white" href="/safety">Open Safety Centre</Link><Link className="rounded-lg border border-slate-300 px-4 py-2" href="/safety/guidelines">Read safety guidelines</Link><Link className="rounded-lg border border-slate-300 px-4 py-2" href="/safety/sos">Emergency information</Link></nav>
  </SimulationShell>;
}
