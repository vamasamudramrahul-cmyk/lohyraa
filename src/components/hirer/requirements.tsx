"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useSimulation } from "@/lib/simulation/store";
import { getHirerRequirementRecords } from "@/lib/simulation/requirement-workflow";

const filters = ["All", "Open", "Closed"] as const;
type Filter = typeof filters[number];

export function HirerRequirements() {
  const { state, activePersona, ready } = useSimulation();
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const rows = useMemo(() => {
    const owned = getHirerRequirementRecords(state, activePersona);
    const normalized = query.trim().toLowerCase();
    return owned.filter(requirement => (filter === "All" || requirement.status === filter) && (!normalized || [requirement.title, requirement.category, requirement.serviceName, requirement.locality, requirement.description, requirement.id].some(value => value?.toLowerCase().includes(normalized))))
      .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
  }, [state, activePersona, filter, query]);
  if (!ready) return <main className="min-h-screen bg-[#F7F7F7] p-5" role="status">Restoring Hirer workspace…</main>;
  const isHirer = activePersona?.role === "hirer";
  const isAdmin = activePersona?.role === "admin";
  return <main className="min-h-screen bg-[#F7F7F7] p-5 text-[#192C2E]"><section className="mx-auto max-w-5xl">
    <Link href={isHirer ? "/hirer/dashboard" : isAdmin ? "/admin" : "/"} className="text-sm font-bold text-teal-700">← {isHirer ? "Hirer dashboard" : isAdmin ? "Admin control centre" : "Demo entry"}</Link>
    <div className="mt-5 flex flex-wrap items-start justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-teal-700">{isAdmin ? "Moderator view" : "Hirer workspace"} · Demo</p><h1 className="mt-2 text-3xl font-black">{isAdmin ? "All requirements" : "My requirements"}</h1><p className="mt-2 text-sm text-slate-600">{isAdmin ? "Fictional requirements across Hirer demo personas." : "Requirements created by the active Hirer persona, plus its workbook examples."}</p></div>{isHirer && <Link href="/hirer/requirements/new" className="h-fit rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white">＋ New requirement</Link>}</div>
    {!isHirer && !isAdmin ? <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">Switch to a Hirer persona to view and manage its requirements. Provider requirement discovery remains available from <Link className="font-bold underline" href="/hirer/provider-details">Find Providers</Link>.</div> : <>
      <div className="mt-6 rounded-2xl border bg-white p-4"><label className="block text-sm font-bold">Search your requirements<input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search title, category, locality or ID" className="mt-1 w-full rounded-lg border p-3 font-normal" /></label><div className="mt-4 flex flex-wrap gap-2" aria-label="Filter requirements by status">{filters.map(item => <button key={item} onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full px-4 py-2 text-xs font-bold ${filter === item ? "bg-[#192C2E] text-white" : "border bg-white text-slate-600"}`}>{item === "Open" ? "Ready to Match" : item} <span className="opacity-75">{item === "All" ? getHirerRequirementRecords(state, activePersona).length : getHirerRequirementRecords(state, activePersona).filter(row => row.status === item).length}</span></button>)}</div></div>
      <div className="mt-5 space-y-3">{rows.map(requirement => {
        const applicationCount = state.applications.filter(application => application.requirementId === requirement.id).length;
        return <article key={requirement.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-lg font-extrabold">{requirement.title}</h2><p className="mt-1 text-sm text-slate-600">{requirement.serviceName || requirement.category} · {requirement.locality}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${requirement.status === "Open" ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>{requirement.status === "Open" ? "Ready to Match" : requirement.status}</span></div><p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">{requirement.description}</p><div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500"><span>{requirement.id}</span><span>{requirement.budget}</span><span>{requirement.frequency || "Frequency not specified"}</span><span>{applicationCount} application{applicationCount === 1 ? "" : "s"}</span></div><Link href={`/hirer/requirements/${requirement.id}`} className="mt-4 inline-flex rounded-lg border border-teal-700 px-3 py-2 text-sm font-bold text-teal-800">View details and applications →</Link></article>;
      })}{!rows.length && <div className="rounded-2xl border border-dashed bg-white p-8 text-center"><h2 className="font-bold">No matching requirements</h2><p className="mt-2 text-sm text-slate-500">Try another search or status filter.</p>{isHirer && <Link href="/hirer/requirements/new" className="mt-4 inline-block text-sm font-bold text-teal-700">Create your first requirement →</Link>}</div>}</div>
    </>}
  </section></main>;
}
