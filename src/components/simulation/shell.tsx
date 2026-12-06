"use client";

import Link from "next/link";
import { useSimulation } from "@/lib/simulation/store";
export function SimulationShell({title,children}:{title:string;children:React.ReactNode}){
 const {activePersona,ready}=useSimulation();
 if(!ready) return <main className="mx-auto max-w-6xl px-4 py-7" role="status" aria-live="polite"><div className="rounded-xl border bg-white p-5 text-sm font-semibold">Restoring your demo workspace…</div></main>;
 return <main className="mx-auto max-w-6xl px-4 py-7"><div className="mb-5 flex flex-wrap items-center justify-between gap-3"><div><h1 className="mt-1 text-3xl font-black">{title}</h1></div><div className="flex items-center gap-2 text-sm"><span className="text-slate-500">{ready?activePersona?.name??"No persona selected":"Loading demo"}</span><Link href="/" className="rounded-lg border px-3 py-2 font-semibold">Switch persona</Link><Link href="/notifications" className="rounded-lg border px-3 py-2 font-semibold">Notifications</Link></div></div>{children}</main>
}
