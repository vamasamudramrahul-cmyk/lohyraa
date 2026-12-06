"use client";
import { useMemo, useState } from "react";
import { useSimulation } from "@/lib/simulation/store";
import { SimulationShell } from "@/components/simulation/shell";
import { getReciprocalReviewPair, reportBookingReview, submitBookingReview } from "@/lib/simulation/review-workflow";

export function ReviewWorkspace({ role }: { role: "provider" | "hirer" }) {
  const { state, activePersona, update } = useSimulation();
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [ratings, setRatings] = useState<Record<string, number>>({});
  const [reportReasons, setReportReasons] = useState<Record<string, string>>({});
  const eligible = useMemo(() => state.bookings.filter(booking => booking.status === "Completed" && (role === "provider" ? booking.providerId === activePersona?.id : booking.hirerId === activePersona?.id)), [state.bookings, role, activePersona?.id]);

  function submit(bookingId: string, subjectId: string) {
    if (!activePersona || activePersona.role !== role) return;
    const text = (drafts[bookingId] ?? "").trim();
    const booking = state.bookings.find(item => item.id === bookingId);
    const rating = ratings[bookingId];
    if (!booking || booking.status !== "Completed" || text.length < 5 || text.length > 1000 || !Number.isInteger(rating) || rating < 1 || rating > 5) return;
    const expectedSubject = role === "provider" ? booking.hirerId : booking.providerId;
    if (subjectId !== expectedSubject || (role === "provider" ? booking.providerId : booking.hirerId) !== activePersona.id) return;
    update(current => submitBookingReview(current, { bookingId, authorId: activePersona.id, subjectId, rating, text, reviewId: `REV-${Date.now()}`, now: new Date().toISOString() }));
    setDrafts(current => ({ ...current, [bookingId]: "" }));
    setRatings(current => ({ ...current, [bookingId]: 0 }));
  }

  function reportReview(reviewId: string, reason: string) {
    if (!activePersona || activePersona.role !== role || !reason) return;
    update(current => reportBookingReview(current, { reviewId, reporterId: activePersona.id, reason, now: new Date().toISOString() }));
    setReportReasons(current => ({ ...current, [reviewId]: "" }));
  }

  return <SimulationShell title="Reviews & feedback">
    <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">Reviews are fictional demo feedback. Each participant’s individual feedback stays hidden until both participants submit for the same completed booking. Ratings are 1–5 and remain blind with written feedback until both participants submit. No public reputation score is calculated.</div>
    {activePersona?.role !== role ? <div className="rounded-xl border bg-white p-5 text-sm text-slate-600">Switch to a {role} demo persona to view and submit feedback for that persona’s completed bookings.</div> : eligible.length === 0 ? <div className="rounded-xl border bg-white p-5 text-sm text-slate-600">No completed bookings are available for feedback yet.</div> : <div className="space-y-4">{eligible.map(booking => {
      const otherId = role === "provider" ? booking.hirerId : booking.providerId;
      const pair = getReciprocalReviewPair(state.reviews, booking.id, activePersona.id, otherId);
      const own = pair?.own;
      const other = pair?.other;
      const revealed = !!pair;
      return <article key={booking.id} className="rounded-2xl border bg-white p-5">
        <div className="flex flex-wrap items-start justify-between gap-2"><div><p className="text-xs text-slate-500">{booking.id}</p><h2 className="mt-1 text-lg font-bold">{booking.service}</h2><p className="text-sm text-slate-500">{booking.providerName} ↔ {booking.hirerName}</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">Completed</span></div>
        {!own ? <div className="mt-4"><fieldset><legend className="text-sm font-semibold">Your rating (1–5)</legend><div className="mt-2 flex gap-2">{[1,2,3,4,5].map(value=><button key={value} type="button" aria-pressed={ratings[booking.id]===value} onClick={()=>setRatings(current=>({...current,[booking.id]:value}))} className={`h-10 w-10 rounded-lg border text-sm font-bold ${ratings[booking.id]===value?"border-teal-700 bg-teal-700 text-white":"bg-white"}`}>{value}</button>)}</div></fieldset><label className="mt-4 block text-sm font-semibold">Your feedback<textarea value={drafts[booking.id] ?? ""} onChange={event => setDrafts(current => ({ ...current, [booking.id]: event.target.value.slice(0, 1000) }))} rows={3} maxLength={1000} placeholder="Share factual feedback about this completed booking (5–1000 characters)." className="mt-2 w-full rounded-xl border p-3 text-sm" /></label><div className="mt-2 flex items-center justify-between gap-3"><span className="text-xs text-slate-500">{(drafts[booking.id] ?? "").length}/1000</span><button onClick={() => submit(booking.id, otherId)} disabled={(drafts[booking.id] ?? "").trim().length < 5 || !ratings[booking.id]} className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-40">Submit feedback</button></div></div> : <p className="mt-4 rounded-lg bg-slate-50 p-3 text-sm text-slate-700">Your feedback has been submitted and is currently blind to the other participant.</p>}
        {pair ? <div className="mt-4 grid gap-3 sm:grid-cols-2"><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Your feedback</p><p className="mt-1 text-xs text-slate-500">Rating: {pair.own.rating ?? "Not recorded in this legacy demo entry"}/5</p><p className="mt-2 whitespace-pre-wrap text-sm">{pair.own.text}</p></div><div className="rounded-xl bg-slate-50 p-3"><p className="text-xs font-bold uppercase tracking-wide text-slate-500">Other participant’s feedback</p><p className="mt-1 text-xs text-slate-500">Rating: {pair.other.rating ?? "Not recorded in this legacy demo entry"}/5</p><p className="mt-2 whitespace-pre-wrap text-sm">{pair.other.text}</p>{pair.other.subjectId === activePersona?.id && !pair.other.reportReason && <div className="mt-3 flex flex-wrap items-center gap-2"><label className="text-xs font-semibold" htmlFor={`report-${pair.other.id}`}>Report this feedback</label><select id={`report-${pair.other.id}`} value={reportReasons[pair.other.id] ?? ""} onChange={event=>setReportReasons(current=>({...current,[pair.other.id]:event.target.value}))} className="rounded-lg border p-2 text-xs"><option value="">Choose a reason</option><option value="Abusive or harassing">Abusive or harassing</option><option value="Threatening content">Threatening content</option><option value="Personal information">Personal information</option><option value="Irrelevant or misleading">Irrelevant or misleading</option><option value="Other concern">Other concern</option></select><button type="button" disabled={!reportReasons[pair.other.id]} onClick={()=>reportReview(pair.other.id,reportReasons[pair.other.id])} className="rounded-lg border px-3 py-2 text-xs font-semibold disabled:opacity-40">Submit report</button></div>}{pair.other.reportReason&&pair.other.reportBy===activePersona?.id&&<p className="mt-2 text-xs text-amber-800">You reported this feedback. Admin review status: {pair.other.reportStatus ?? "Open"}.</p>}</div></div> : <p className="mt-3 text-xs text-slate-500">{own ? "Waiting for the other participant. Neither individual review is visible yet." : other ? "The other participant has submitted blind feedback. Your submission will reveal both reviews together." : "Both participants must submit before either review is revealed."}</p>}
      </article>;
    })}</div>}
  </SimulationShell>;
}
