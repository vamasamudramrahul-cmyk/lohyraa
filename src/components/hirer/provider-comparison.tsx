"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DEMO_PROVIDERS } from "@/lib/simulation/providers";
import { getProviderProfile } from "@/lib/simulation/selectors";
import { useSimulation } from "@/lib/simulation/store";

export function ProviderComparison() {
  const { state } = useSimulation();
  const [selected, setSelected] = useState<string[]>([]);
  const providers = useMemo(() => DEMO_PROVIDERS.map(base => {
    const profile = getProviderProfile(state, base.id);
    return { base, profile, services: profile?.services.filter(service => service.available) ?? [] };
  }).filter(item => item.profile?.visibility === "Visible" && item.services.length > 0), [state]);
  const chosen = providers.filter(item => selected.includes(item.base.id));
  const toggle = (id: string) => setSelected(current => current.includes(id) ? current.filter(value => value !== id) : current.length < 2 ? [...current, id] : current);

  return <main className="min-h-screen bg-[#F7F7F7] px-5 py-8 text-[#192C2E]"><div className="mx-auto max-w-6xl">
    <Link href="/hirer/dashboard" className="text-sm font-bold text-[#368886]">← Hirer dashboard</Link>
    <div className="mt-5 flex flex-wrap items-end justify-between gap-3"><div><p className="text-xs font-bold uppercase tracking-widest text-[#368886]">Hirer workspace</p><h1 className="mt-2 text-3xl font-black">Compare providers</h1><p className="mt-2 max-w-2xl text-sm text-[#647272]">Choose up to two visible providers to compare their currently available services. Only information shared in their demo profiles is shown.</p></div><span className="rounded-full bg-[#e6f1f0] px-3 py-2 text-xs font-bold">{selected.length}/2 selected</span></div>
    {providers.length === 0 ? <section className="mt-7 rounded-2xl border border-dashed border-[#c9d5d3] bg-white p-7"><h2 className="text-lg font-extrabold">No providers are currently visible</h2><p className="mt-2 text-sm leading-6 text-[#647272]">Providers appear here only after they set their profile visibility to Visible and have at least one available service. This protects hidden profiles from discovery and comparison.</p><Link href="/hirer/provider-details" className="mt-4 inline-flex rounded-xl bg-[#192c2e] px-4 py-3 text-sm font-bold text-white">Browse discovery</Link></section> : <>
      <section className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">{providers.map(({base,profile,services}) => <article key={base.id} className={`rounded-2xl border bg-white p-5 ${selected.includes(base.id)?"border-[#368886] ring-2 ring-[#368886]/15":"border-[#e1e8e7]"}`}><div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-extrabold">{profile?.displayName}</h2><p className="mt-1 text-xs text-[#718080]">{services[0]?.category ?? base.category} · {profile?.area}</p></div><span className="rounded-full bg-[#edf5f2] px-2 py-1 text-[10px] font-bold text-[#23635c]">Visible</span></div><p className="mt-3 line-clamp-3 text-sm leading-6 text-[#647272]">{profile?.bio}</p><p className="mt-4 text-xs font-bold text-[#192c2e]">{services.length} available service{services.length===1?"":"s"}</p><ul className="mt-2 space-y-2">{services.slice(0,2).map(service=><li key={service.id} className="rounded-xl bg-[#f5f7f6] p-3"><p className="text-sm font-bold">{service.name}</p><p className="mt-1 text-xs text-[#718080]">{service.priceType} · {service.price} · {service.mode}</p></li>)}</ul><div className="mt-4 flex flex-wrap gap-2"><button type="button" onClick={()=>toggle(base.id)} disabled={!selected.includes(base.id)&&selected.length>=2} className="rounded-xl bg-[#192c2e] px-3 py-2 text-xs font-bold text-white disabled:cursor-not-allowed disabled:opacity-40">{selected.includes(base.id)?"Remove from compare":"Add to compare"}</button><Link href={`/providers/${base.id}`} className="rounded-xl border border-[#dce5e3] px-3 py-2 text-xs font-bold">View profile</Link></div></article>)}</section>
      {chosen.length>0 && <section className="mt-8 rounded-2xl border border-[#e1e8e7] bg-white p-5"><div className="flex items-center justify-between gap-3"><h2 className="text-xl font-black">Side-by-side comparison</h2><button type="button" onClick={()=>setSelected([])} className="text-xs font-bold text-[#368886]">Clear selection</button></div><div className="mt-4 overflow-x-auto"><table className="w-full min-w-[520px] text-left text-sm"><thead><tr><th className="w-36 p-3 text-xs text-[#718080]">Detail</th>{chosen.map(item=><th key={item.base.id} className="p-3 font-extrabold">{item.profile?.displayName}</th>)}</tr></thead><tbody className="divide-y divide-[#edf1f0]">{[
        {label:"Locality",values:chosen.map(item=>item.profile?.area??"—")},
        {label:"Category",values:chosen.map(item=>item.services[0]?.category??"—")},
        {label:"Experience",values:chosen.map(item=>`${item.base.experience} years (demo profile)`)},
        {label:"Languages",values:chosen.map(item=>item.base.languages.join(", "))},
        {label:"Skills",values:chosen.map(item=>item.base.skills.join(", "))},
        {label:"Work mode",values:chosen.map(item=>[...new Set(item.services.map(service=>service.mode))].join("; "))},
        {label:"Available services",values:chosen.map(item=>item.services.map(service=>service.name).join("; "))},
      ].map(row=><tr key={row.label}><th className="p-3 align-top text-xs font-bold text-[#718080]">{row.label}</th>{row.values.map((value,index)=><td key={chosen[index].base.id} className="p-3 align-top">{value}</td>)}</tr>)}</tbody></table></div><p className="mt-3 text-xs leading-5 text-[#849090]">Experience, languages and skills are illustrative seeded demo information. Service prices and availability come from the saved shared profile.</p></section>}
    </>}
  </div></main>;
}
