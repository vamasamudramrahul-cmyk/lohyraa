"use client";

import Link from "next/link";
import { useSimulation } from "@/lib/simulation/store";
import { SimulationShell } from "./shell";
import { markAllNoticesRead, markNoticeRead, noticesForPersona } from "@/lib/simulation/scope";
import { safeNoticeHref } from "@/lib/simulation/communication-workflow";

export function NotificationsDemo() {
  const { state, activePersona, update } = useSimulation();
  const notices = noticesForPersona(state.notices, activePersona?.id);
  const unread = notices.filter(notice => !notice.read).length;
  return <SimulationShell title="Notifications">
    <section className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4">
      <div><p className="text-sm text-slate-600">Notifications for {activePersona?.name ?? "the selected demo persona"}</p><p className="mt-1 text-2xl font-black">{unread} <span className="text-sm font-semibold text-slate-500">unread</span></p></div>
      <button type="button" disabled={!unread || !activePersona} onClick={() => update(current => ({ ...current, notices: markAllNoticesRead(current.notices, activePersona?.id) }))} className="rounded-lg border px-3 py-2 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40">Mark all as read</button>
    </section>
    <div className="space-y-3">{notices.map(notice => <article key={notice.id} className="rounded-xl border bg-white p-4">
      <div className="flex flex-wrap justify-between gap-3"><b>{notice.title}</b><span className={`text-xs font-semibold ${notice.read ? "text-slate-500" : "text-teal-700"}`}>{notice.read ? "Read" : "Unread"}</span></div>
      <p className="mt-2 text-sm text-slate-600">{notice.body}</p>
      {notice.createdAt && <p className="mt-2 text-xs text-slate-400">{new Date(notice.createdAt).toLocaleString()}</p>}
      <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
        {!notice.read && <button type="button" onClick={() => update(current => ({ ...current, notices: markNoticeRead(current.notices, notice.id, activePersona?.id) }))} className="text-teal-700 underline">Mark read</button>}
        <Link href={safeNoticeHref(notice)} onClick={() => { if (!notice.read) update(current => ({ ...current, notices: markNoticeRead(current.notices, notice.id, activePersona?.id) })); }} className="text-teal-700 underline">Open related demo page</Link>
      </div>
    </article>)}</div>
    {notices.length === 0 && <p className="rounded-xl border bg-white p-4 text-sm text-slate-500">No notifications for this demo persona.</p>}
    <nav aria-label="Notification destinations" className="mt-5 flex flex-wrap gap-3 text-sm font-semibold"><Link className="text-teal-700 underline" href="/">Return to demo entry</Link>{activePersona?.role === "provider" && <Link className="text-teal-700 underline" href="/provider/dashboard">Provider dashboard</Link>}{activePersona?.role === "hirer" && <Link className="text-teal-700 underline" href="/hirer/dashboard">Hirer dashboard</Link>}{activePersona?.role === "admin" && <Link className="text-teal-700 underline" href="/admin">Admin control centre</Link>}</nav>
  </SimulationShell>;
}
