"use client";

import Link from "next/link";
import {useState} from "react";
import {useSimulation} from "@/lib/simulation/store";
import {getDemoProvider} from "@/lib/simulation/providers";
import {getPublicProviderProfile} from "@/lib/simulation/selectors";
type Tab="Overview"|"Services"|"Portfolio"|"Reviews";
export function ProviderPublicProfile({providerId}:{providerId:string}){
 const {state,activePersona,update,ready}=useSimulation();
 const base=getDemoProvider(providerId);
 const isOwner=!!base && activePersona?.role==="provider" && activePersona.id===base.id;
 const provider=getPublicProviderProfile(state,base?.id??providerId,isOwner);
 const backHref=isOwner?"/provider/dashboard":"/hirer/provider-details";
 const [tab,setTab]=useState<Tab>("Overview");
 const [notice,setNotice]=useState("");
 if(!ready) return <main className="mx-auto max-w-4xl p-8" role="status">Restoring your demo workspace…</main>;
 if(!activePersona) return <main className="mx-auto max-w-4xl p-8"><Link href="/">Return to demo entry</Link><h1 className="mt-5 text-2xl font-black">Choose a demo persona</h1></main>;
 if(!provider)return <main className="mx-auto max-w-4xl p-8"><Link href={backHref}>← Back</Link><h1 className="mt-5 text-2xl font-black">Provider profile unavailable</h1><p className="mt-2 text-sm text-slate-600">This profile is not currently visible in Hirer discovery, or the selected record is unavailable.</p></main>;
 const report=()=>{update(s=>({...s,moderation:[`Profile report · ${provider.name} (${provider.id}) · Submitted by ${activePersona?.name??"Demo visitor"} · Local simulation`,...s.moderation]}));setNotice("Profile report added to the simulated admin moderation queue.");};

 return <main className="min-h-screen bg-[#F7F7F7] text-[#192C2E]"><header className="border-b bg-white"><div className="mx-auto flex max-w-6xl justify-between px-5 py-5"><Link href="/" className="text-2xl font-black">LOHYRA<span className="text-teal-600">.</span></Link><nav className="flex gap-4 text-sm font-semibold"><Link href={backHref}>Back to workspace</Link></nav></div></header>
 <div className="mx-auto max-w-6xl px-5 py-8"><Link href={backHref} className="text-sm font-bold text-teal-700">← {isOwner?"Provider dashboard":"Back to providers"}</Link><section className="mt-5 rounded-3xl border bg-white p-6 md:p-8">
 <div className="flex flex-wrap items-start justify-between gap-5"><div className="flex gap-4"><div className="grid h-20 w-20 place-items-center overflow-hidden rounded-2xl bg-teal-50 text-xl font-black text-teal-800">{provider.profilePhotoDataUrl?<img src={provider.profilePhotoDataUrl} alt={`${provider.name} profile`} className="h-full w-full object-cover"/>:provider.initials}</div><div><h1 className="text-3xl font-black">{provider.name}</h1><span className="mt-2 inline-block rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">{isOwner?"PRIVATE OWNER PREVIEW":"FICTIONAL DEMO PROFILE"}</span><p className="mt-2 text-sm text-slate-600">{provider.area} · {provider.experience} years experience</p><p className="mt-1 text-sm text-slate-600">{provider.category}</p></div></div><div className="flex gap-2">{!isOwner&&activePersona?.role==="hirer"&&<><button onClick={report} className="rounded-xl border px-4 py-2 text-sm font-bold">Report profile</button></>}</div></div>
 {notice&&<p role="status" className="mt-4 rounded-xl bg-teal-50 p-3 text-sm text-teal-900">{notice}</p>}
 <div className="mt-7 flex flex-wrap gap-2 border-b">{(["Overview","Services","Portfolio","Reviews"] as Tab[]).map(t=><button key={t} onClick={()=>setTab(t)} className={`border-b-2 px-4 py-3 text-sm font-bold ${tab===t?"border-teal-600 text-teal-800":"border-transparent text-slate-500"}`}>{t}</button>)}</div>
 {tab==="Overview"&&<div className="grid gap-8 py-6 md:grid-cols-2"><div><h2 className="font-extrabold">About this provider</h2><p className="mt-3 text-sm leading-7 text-slate-600">{provider.intro}</p><h3 className="mt-5 font-bold">Skills</h3><div className="mt-3 flex flex-wrap gap-2">{provider.skills.map(x=><span key={x} className="rounded-full bg-slate-100 px-3 py-2 text-xs">{x}</span>)}</div></div><div><h2 className="font-extrabold">Profile details</h2><p className="mt-3 text-sm text-slate-600">Service area: {provider.area}</p><p className="mt-2 text-sm text-slate-600">Languages: {provider.languages.join(", ")}</p><p className="mt-2 text-sm text-slate-600">Indicative price: {provider.priceLabel}</p></div></div>}
 {tab==="Services"&&<div className="grid gap-3 py-6 md:grid-cols-2">{provider.services.map(x=><article key={x.name} className="rounded-xl border p-4"><b>{x.name}</b><p className="mt-2 text-sm text-slate-600">{x.description}</p><p className="mt-3 font-bold">{x.price}</p><p className="text-xs text-slate-500">{x.mode} · {x.available?"Demo availability: available":"Demo availability: unavailable"}</p></article>)}</div>}
 {tab==="Portfolio"&&<div className="grid gap-3 py-6 sm:grid-cols-2">{provider.portfolio.map(x=><div key={x} className="rounded-xl bg-teal-50 p-5 text-sm font-semibold">{x}<p className="mt-2 text-xs font-normal text-slate-500">Illustrative fictional sample</p></div>)}</div>}
 {tab==="Reviews"&&<p className="py-8 text-sm text-slate-600">No public reviews are currently published. Feedback remains private until the blind-submission and approved moderation requirements are satisfied.</p>}
 <p className="mt-5 rounded-xl bg-amber-50 p-3 text-xs text-amber-900">Fictional demo profile. No provider is contacted and no real booking or payment occurs.</p>
 </section></div></main>;
}
