"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DEMO_PROVIDERS } from "@/lib/simulation/providers";
import { getProviderProfile } from "@/lib/simulation/selectors";
import { useSimulation } from "@/lib/simulation/store";
import { ProviderPublicProfile } from "@/components/provider/public-profile";

export function HirerProviderDetails() {
  const { state, activePersona, ready } = useSimulation();
  const [providerId, setProviderId] = useState<string | null>(null);
  const visible = useMemo(() => DEMO_PROVIDERS.map(base => ({ base, profile: getProviderProfile(state, base.id) }))
    .filter((item): item is { base: (typeof DEMO_PROVIDERS)[number]; profile: NonNullable<ReturnType<typeof getProviderProfile>> } => item.profile?.visibility === "Visible" && item.profile.services.some(service => service.available)), [state]);
  if (!ready) return <main className="min-h-screen bg-[#F7F7F7] px-5 py-8" role="status">Restoring Hirer workspace…</main>;
  if (activePersona?.role !== "hirer") return <main className="min-h-screen bg-[#F7F7F7] px-5 py-8"><Link href="/">Return to demo entry</Link><h1 className="mt-4 text-2xl font-black">Select a Hirer persona</h1></main>;
  if (providerId) return <ProviderPublicProfile providerId={providerId} />;
  return <main className="min-h-screen bg-[#F7F7F7] px-5 py-8 text-[#192C2E]"><div className="mx-auto max-w-6xl">
    <Link href="/hirer/dashboard" className="text-sm font-bold text-teal-700">← Hirer dashboard</Link>
    <header className="mt-5"><p className="text-xs font-bold uppercase tracking-widest text-teal-700">Hirer workspace</p><h1 className="mt-2 text-3xl font-black">Provider details</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Choose a visible provider to review their shared profile, services and demo availability. Hidden profiles and unavailable services are not presented as discoverable options.</p></header>
    {visible.length === 0 ? <section className="mt-7 rounded-2xl border border-dashed bg-white p-7"><h2 className="text-lg font-extrabold">No providers are currently discoverable</h2><p className="mt-2 text-sm text-slate-600">A provider appears here only when their profile is Visible and at least one service is available.</p><Link href="/hirer/provider-details" className="mt-4 inline-flex rounded-xl bg-[#192c2e] px-4 py-3 text-sm font-bold text-white">Browse discovery</Link></section> : <section className="mt-7 grid gap-4 md:grid-cols-2">{visible.map(({base,profile}) => <article key={base.id} className="rounded-2xl border border-slate-200 bg-white p-5"><div className="flex items-start justify-between gap-3"><div><h2 className="text-lg font-extrabold">{profile.displayName}</h2><p className="mt-1 text-xs text-slate-500">{profile.area} · {profile.services.filter(s=>s.available).length} available services</p></div><span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800">Visible</span></div><p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{profile.bio}</p><ul className="mt-4 space-y-2">{profile.services.filter(s=>s.available).slice(0,3).map(service=><li key={service.id} className="rounded-xl bg-slate-50 p-3"><p className="text-sm font-bold">{service.name}</p><p className="mt-1 text-xs text-slate-500">{service.category} · {service.priceType}: {service.price} · {service.mode}</p></li>)}</ul><button type="button" onClick={()=>setProviderId(base.id)} className="mt-4 rounded-xl bg-[#192c2e] px-4 py-3 text-sm font-bold text-white">View full provider details</button></article>)}</section>}
    <p className="mt-6 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-900">Fictional local demonstration. Profile information is limited to fields shared by the provider. No contact details or exact residential addresses are displayed.</p>
  </div></main>;
}
