"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSimulation } from "@/lib/simulation/store";

const categories = ["Home Tuition", "Tailoring", "Cooking", "Beauty Services"];
const serviceModes = ["At hirer location", "At provider location", "Flexible / agreed"];
const frequencies = ["One-time", "Occasional", "Weekly", "Multiple times per week", "Monthly"];
const urgencies = ["As soon as possible", "Within 1 week", "Specific date", "Flexible"];

export function RequirementCreate() {
  const { createRequirement, activePersona, ready, persistenceStatus } = useSimulation();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Home Tuition");
  const [serviceName, setServiceName] = useState("");
  const [description, setDescription] = useState("");
  const [scope, setScope] = useState("");
  const [serviceMode, setServiceMode] = useState("Flexible / agreed");
  const [frequency, setFrequency] = useState("Weekly");
  const [urgency, setUrgency] = useState("Flexible");
  const [locality, setLocality] = useState(activePersona?.role === "hirer" ? activePersona.locality : "");
  const [budget, setBudget] = useState("");
  const [minimum, setMinimum] = useState("");
  const [maximum, setMaximum] = useState("");
  const [budgetUnit, setBudgetUnit] = useState("per session");
  const [day, setDay] = useState("Saturday");
  const [start, setStart] = useState("09:00");
  const [end, setEnd] = useState("11:00");
  const [availabilityFlexible, setAvailabilityFlexible] = useState(true);
  const [languages, setLanguages] = useState("");
  const [preferences, setPreferences] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [done, setDone] = useState(false);
  const [createdId, setCreatedId] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!locality && activePersona?.role === "hirer") setLocality(activePersona.locality);
  }, [activePersona, locality]);

  function submit() {
    const parsedMinimum = minimum.trim() ? Number(minimum) : null;
    const parsedMaximum = maximum.trim() ? Number(maximum) : null;
    if ((minimum.trim() && (parsedMinimum === null || !Number.isFinite(parsedMinimum) || parsedMinimum < 0)) || (maximum.trim() && (parsedMaximum === null || !Number.isFinite(parsedMaximum) || parsedMaximum < 0))) {
      setError("Enter valid non-negative budget amounts, or leave them blank.");
      return;
    }
    const preferenceRows = preferences.split("\n").map(line => line.trim()).filter(Boolean).map(line => {
      const separator = line.indexOf(":");
      return separator < 0 ? { type: "Other", value: line } : { type: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim() };
    });
    if (preferenceRows.some(item => !item.type || !item.value)) {
      setError("Write preferences as Type: value, one per line.");
      return;
    }
    const result = createRequirement({
      title, category, description, locality, budget,
      serviceName: serviceName.trim() || undefined,
      quantityOrScope: scope.trim() || undefined,
      serviceMode, frequency, urgency,
      additionalNotes: additionalNotes.trim() || undefined,
      budgetRange: parsedMinimum !== null || parsedMaximum !== null ? { minimum: parsedMinimum, maximum: parsedMaximum, currency: "INR", unit: budgetUnit } : undefined,
      availability: [{ day, timeRange: `${start}–${end}`, start, end, flexible: availabilityFlexible }],
      preferences: preferenceRows,
      languages: languages.split(",").map(item => item.trim()).filter(Boolean),
    });
    if (!result.ok) {
      setError(result.reason === "persona-required" ? "Switch to a Hirer persona before creating a requirement. No record was created." : "Check the required fields, budget range, preferences and availability, then try again.");
      return;
    }
    setCreatedId(result.requirementId);
    setDone(true);
    setError("");
  }

  const isHirer = activePersona?.role === "hirer";
  if (!ready) return <main className="min-h-screen bg-[#F7F7F7] p-5" role="status">Restoring Hirer workspace…</main>;
  return <main className="min-h-screen bg-[#F7F7F7] p-5 text-[#192C2E]">
    <section className="mx-auto max-w-4xl">
      <Link href="/hirer/dashboard" className="text-sm font-bold text-teal-700">← Hirer dashboard</Link>
      <div className="mt-5"><p className="text-xs font-bold uppercase tracking-widest text-teal-700">Hirer workspace · Fictional demo</p><h1 className="mt-2 text-3xl font-black">Create a requirement</h1><p className="mt-2 text-sm text-slate-600">Describe the service, schedule, budget and preferences so Providers can understand what you need.</p></div>
      {!isHirer && <p role="alert" className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">This form is available only in the Hirer demo persona. Switch persona from the home screen.</p>}
      {done ? <div className="mt-6 rounded-2xl border bg-white p-6"><p className="text-xs font-bold uppercase tracking-wider text-teal-700">Saved in this browser demo</p><h2 className="mt-2 text-xl font-bold">Requirement created</h2><p className="mt-2 text-sm text-slate-600">{title} · {category} · {locality}</p><p className="mt-1 text-xs text-slate-500">{createdId} · Ready to Match in this simulation</p><div className="mt-5 flex flex-wrap gap-2"><Link href={`/hirer/requirements/${createdId}`} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white">View requirement</Link><Link href="/hirer/requirements" className="rounded-lg border px-4 py-2 text-sm font-bold">My requirements</Link></div></div> : <div className="mt-6 space-y-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <section><h2 className="text-lg font-extrabold">1. Service details</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold sm:col-span-2">Requirement title<input value={title} onChange={event => setTitle(event.target.value)} required minLength={5} maxLength={100} placeholder="e.g. Weekend mathematics tutor" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold">Category<select value={category} onChange={event => setCategory(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{categories.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-bold">Specific service<input value={serviceName} onChange={event => setServiceName(event.target.value)} maxLength={120} placeholder="e.g. Mathematics and science tutoring" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold sm:col-span-2">Description<textarea value={description} onChange={event => setDescription(event.target.value)} rows={4} required minLength={10} maxLength={2000} placeholder="Explain what you need and any important context…" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold sm:col-span-2">Quantity or scope<input value={scope} onChange={event => setScope(event.target.value)} maxLength={300} placeholder="e.g. Class 8 maths and science, two hours each weekend" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
        </div></section>
        <section className="border-t pt-5"><h2 className="text-lg font-extrabold">2. Location and schedule</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold">Locality<input value={locality} onChange={event => setLocality(event.target.value)} required maxLength={120} placeholder="Your locality" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold">Service mode<select value={serviceMode} onChange={event => setServiceMode(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{serviceModes.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-bold">Frequency<select value={frequency} onChange={event => setFrequency(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{frequencies.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-bold">Urgency<select value={urgency} onChange={event => setUrgency(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{urgencies.map(item => <option key={item}>{item}</option>)}</select></label>
          <label className="text-sm font-bold">Preferred day<select value={day} onChange={event => setDay(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map(item => <option key={item}>{item}</option>)}</select></label>
          <div className="grid grid-cols-2 gap-2"><label className="text-sm font-bold">Start<input type="time" value={start} onChange={event => setStart(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label><label className="text-sm font-bold">End<input type="time" value={end} onChange={event => setEnd(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label></div>
          <label className="flex items-center gap-2 text-sm sm:col-span-2"><input type="checkbox" checked={availabilityFlexible} onChange={event => setAvailabilityFlexible(event.target.checked)} /> My schedule can be flexible</label>
        </div></section>
        <section className="border-t pt-5"><h2 className="text-lg font-extrabold">3. Budget</h2><div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-bold sm:col-span-2">Indicative budget (required)<input value={budget} onChange={event => setBudget(event.target.value)} required maxLength={120} placeholder="e.g. ₹500–₹700 per session" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold">Minimum amount (optional)<input type="number" min="0" value={minimum} onChange={event => setMinimum(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold">Maximum amount (optional)<input type="number" min="0" value={maximum} onChange={event => setMaximum(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold">Budget unit<select value={budgetUnit} onChange={event => setBudgetUnit(event.target.value)} className="mt-1 w-full rounded-lg border p-3 font-normal">{["per session", "per hour", "per day", "per week", "per month", "one-time"].map(item => <option key={item}>{item}</option>)}</select></label>
        </div></section>
        <section className="border-t pt-5"><h2 className="text-lg font-extrabold">4. Preferences and notes</h2><div className="mt-4 grid gap-4">
          <label className="text-sm font-bold">Preferred languages<input value={languages} onChange={event => setLanguages(event.target.value)} placeholder="e.g. Telugu, Hindi, English" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
          <label className="text-sm font-bold">Service preferences<textarea value={preferences} onChange={event => setPreferences(event.target.value)} rows={3} placeholder={'One preference per line, in Type: value format\nLanguage: Hindi and English\nExperience: At least 2 years'} className="mt-1 w-full rounded-lg border p-3 font-normal" /><span className="mt-1 block text-xs font-normal text-slate-500">Each line becomes a separate preference. Example: Punctuality: Arrive on time.</span></label>
          <label className="text-sm font-bold">Additional notes (optional)<textarea value={additionalNotes} onChange={event => setAdditionalNotes(event.target.value)} rows={3} maxLength={1000} className="mt-1 w-full rounded-lg border p-3 font-normal" /></label>
        </div></section>
        {error && <p role="alert" className="rounded-lg bg-rose-50 p-3 text-sm text-rose-800">{error}</p>}
        {persistenceStatus === "unavailable" && <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Browser storage is unavailable. Your changes may not persist after this session.</p>}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5"><p className="max-w-xl text-xs leading-5 text-slate-500">This creates a fictional requirement in local browser state. It does not contact Providers or create a booking.</p><button onClick={submit} disabled={!ready || !isHirer} className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50">{!ready ? "Loading demo state…" : "Create simulated requirement"}</button></div>
      </div>}
    </section>
  </main>;
}
