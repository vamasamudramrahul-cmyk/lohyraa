"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSimulation } from "@/lib/simulation/store";
import { Brand } from "@/components/brand";
export function RoleLanding({role}:{role:"provider"|"hirer"}){
 const router = useRouter();
 const {activePersona,ready}=useSimulation();
 useEffect(()=>{if(ready&&activePersona?.role!==role)router.replace("/")},[ready,activePersona,role,router]);
 if(!ready||activePersona?.role!==role)return <main className="p-10">Opening simulation…</main>;
 return <main className="min-h-screen"><header className="border-b border-line bg-white"><div className="shell flex h-20 items-center justify-between"><Brand/><div className="flex items-center gap-3 text-sm"><span className="text-muted">{activePersona.name} · Simulated demo</span><Link href="/" className="btn-secondary">Switch persona</Link></div></div></header><section className="shell py-12"><p className="text-sm font-bold uppercase tracking-widest text-brand">LOHYRA · {role} workspace</p><h1 className="mt-3 text-4xl font-black">Welcome, {activePersona.name}.</h1><p className="mt-3 text-muted">Explore your fictional {role} journey. Actions are simulated locally in this browser.</p><div className="mt-8 flex flex-wrap gap-3">{(role==="provider"?[["Dashboard","/provider/dashboard"],["Discover requirements","/provider/applications"],["Requests","/provider/requests"],["Bookings","/provider/bookings"],["Profile","/provider/profile"],["Conversations","/communications"],["Safety","/provider/safety"]]:[["Dashboard","/hirer/dashboard"],["Find providers","/hirer/provider-details"],["Create requirement","/hirer/requirements/new"],["Requirements","/hirer/requirements"],["Bookings","/hirer/bookings"],["Conversations","/communications"],["Safety","/safety"]]).map(([label,href])=><Link key={href} href={href} className="btn-primary">{label}</Link>)}</div><div className="panel mt-8 p-5"><b>Simulation notice</b><p className="mt-2 text-sm text-muted">No real authentication, external messages, payments, verification or emergency response. Demo state is held in browser storage where available.</p></div></section></main>
}
