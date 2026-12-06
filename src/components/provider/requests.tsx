"use client";

import Link from "next/link";

import { useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { useSimulation } from "@/lib/simulation/store";
import { getProviderApplicationRecords } from "@/lib/simulation/selectors";

type ApplicationFilter = "All" | "Submitted" | "Shortlisted" | "Accepted" | "Declined";

export function ProviderRequests() {
  const pathname = usePathname();
  const isApplicationsPage = pathname === "/provider/applications";
  const { state, activePersona, apply, ready } = useSimulation();

  const [message, setMessage] = useState("I would be happy to discuss this service.");
  const [notice, setNotice] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<ApplicationFilter>("All");

  const isProvider = activePersona?.role === "provider";

  const requirements = useMemo(
    () =>
      state.requirements
        .filter(requirement => requirement.status === "Open")
        .filter(requirement => {
          const term = query.trim().toLowerCase();
          return (
            !term ||
            [
              requirement.title,
              requirement.category,
              requirement.locality,
              requirement.description,
            ].some(value => value.toLowerCase().includes(term))
          );
        })
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [state.requirements, query]
  );

  const applications = useMemo(
    () =>
      getProviderApplicationRecords(state, activePersona?.id ?? "")
        .filter(application => filter === "All" || application.status === filter)
        .filter(application => {
          const term = query.trim().toLowerCase();
          const requirement = application.requirement;

          return (
            !term ||
            [
              requirement?.title ?? "",
              requirement?.category ?? "",
              requirement?.locality ?? "",
              application.message,
            ].some(value => value.toLowerCase().includes(term))
          );
        }),
    [state, activePersona?.id, filter, query]
  );

  // All Hooks must execute before this conditional return.
  if (!ready) {
    return (
      <main
        className="mx-auto min-h-screen max-w-5xl p-5"
        role="status"
      >
        Restoring Provider workspace…
      </main>
    );
  }

  const appliedIds = new Set(
    state.applications
      .filter(application => application.providerId === activePersona?.id)
      .map(application => application.requirementId)
  );

  const submit = (requirementId: string) => {
    const result = apply(requirementId, message);

    setNotice(
      result.ok
        ? `Application ${result.applicationId} submitted in the local simulation.`
        : result.reason === "already-applied"
          ? "You have already applied to this requirement."
          : result.reason === "persona-required"
            ? "Switch to a Provider demo persona before applying."
            : result.reason === "message-too-short"
              ? "Add at least 10 characters to your application message."
              : "This requirement is no longer available. No application was created."
    );
  };

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-5 text-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/provider/dashboard"
          className="text-sm font-bold text-teal-700"
        >
          ← Provider dashboard
        </Link>

        <span className="rounded-full bg-amber-50 px-3 py-1.5 text-[10px] font-black tracking-wider text-amber-800">
          FICTIONAL DEMO
        </span>
      </div>

      <h1 className="mt-5 text-3xl font-black">
        {isApplicationsPage ? "My applications" : "Discover requirements"}
      </h1>

      <p className="mt-2 text-sm text-slate-600">
        {isApplicationsPage
          ? "Review the status of applications submitted by the active Provider persona."
          : `Browse open requirements and apply as ${activePersona?.name ?? "a demo provider"}.`}
      </p>

      <nav
        aria-label="Provider request navigation"
        className="mt-5 flex flex-wrap gap-2 border-b pb-3"
      >
        <Link
          aria-current={!isApplicationsPage ? "page" : undefined}
          href="/provider/requests"
          className={`rounded-lg px-4 py-2 text-sm font-bold ${
            !isApplicationsPage
              ? "bg-teal-700 text-white"
              : "border text-slate-700"
          }`}
        >
          Discover requirements
        </Link>

        <Link
          aria-current={isApplicationsPage ? "page" : undefined}
          href="/provider/applications"
          className={`rounded-lg px-4 py-2 text-sm font-bold ${
            isApplicationsPage
              ? "bg-teal-700 text-white"
              : "border text-slate-700"
          }`}
        >
          My applications (
          {getProviderApplicationRecords(state, activePersona?.id ?? "").length}
          )
        </Link>
      </nav>

      {!isProvider && (
        <p
          role="status"
          className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900"
        >
          Select a Provider demo persona to view Provider-owned applications
          or submit an application. This is a simulated role selector, not
          authentication.
        </p>
      )}

      <label className="mt-5 block text-sm font-semibold">
        Search {isApplicationsPage ? "your applications" : "open requirements"}

        <input
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder="Search title, category, locality…"
          className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm"
        />
      </label>

      {isApplicationsPage ? (
        <section className="mt-5">
          <div
            className="flex flex-wrap gap-2"
            aria-label="Filter applications by status"
          >
            {(
              ["All", "Submitted", "Shortlisted", "Accepted", "Declined"] as ApplicationFilter[]
            ).map(status => (
              <button
                key={status}
                type="button"
                aria-pressed={filter === status}
                onClick={() => setFilter(status)}
                className={`rounded-full px-3 py-2 text-xs font-bold ${
                  filter === status
                    ? "bg-slate-900 text-white"
                    : "border bg-white text-slate-700"
                }`}
              >
                {status}
              </button>
            ))}
          </div>

          <div className="mt-4 space-y-3">
            {applications.map(application => (
              <article
                key={application.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-extrabold">
                      {application.requirement?.title ??
                        "Requirement no longer available"}
                    </h2>

                    <p className="mt-1 text-sm text-slate-600">
                      {application.requirement
                        ? `${application.requirement.category} · ${application.requirement.locality}`
                        : "The original requirement record is unavailable."}
                    </p>
                  </div>

                  <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold">
                    {application.status}
                  </span>
                </div>

                <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
                  {application.message}
                </p>

                <p className="mt-3 text-xs text-slate-500">
                  Application ID: {application.id}
                </p>
              </article>
            ))}

            {applications.length === 0 && (
              <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">
                No applications match this filter.
              </p>
            )}
          </div>
        </section>
      ) : (
        <section className="mt-5 space-y-3">
          {requirements.map(requirement => {
            const applied = appliedIds.has(requirement.id);

            return (
              <article
                key={requirement.id}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h2 className="font-extrabold">
                      {requirement.title}
                    </h2>

                    <p className="mt-1 text-sm text-slate-600">
                      {requirement.category} · {requirement.locality} ·{" "}
                      {requirement.budget}
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">
                    Ready to Match
                  </span>
                </div>

                <p className="mt-3 text-sm">
                  {requirement.description}
                </p>

                {requirement.serviceName && (
                  <p className="mt-2 text-xs text-slate-500">
                    Service: {requirement.serviceName}
                    {requirement.serviceMode
                      ? ` · ${requirement.serviceMode}`
                      : ""}
                    {requirement.urgency
                      ? ` · ${requirement.urgency}`
                      : ""}
                  </p>
                )}

                <label className="mt-3 block text-xs font-semibold text-slate-700">
                  Application message

                  <textarea
                    aria-label={`Application message for ${requirement.title}`}
                    value={message}
                    onChange={event => setMessage(event.target.value)}
                    rows={2}
                    maxLength={1000}
                    className="mt-1 w-full rounded-lg border p-2 text-sm"
                  />
                </label>

                <button
                  disabled={
                    !isProvider ||
                    applied ||
                    message.trim().length < 10
                  }
                  onClick={() => submit(requirement.id)}
                  className="mt-2 rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white disabled:opacity-40"
                >
                  {applied ? "Already applied" : "Apply · Demo"}
                </button>
              </article>
            );
          })}

          {requirements.length === 0 && (
            <p className="rounded-xl border border-dashed p-8 text-center text-sm text-slate-500">
              No open requirements match your search.
            </p>
          )}
        </section>
      )}

      {notice && (
        <p
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl bg-teal-50 p-4 text-sm text-teal-900"
        >
          {notice}
        </p>
      )}

      <p className="mt-6 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-900">
        All listings, applications and status changes are fictional
        browser-local simulation data. An application is not a booking,
        and submitting one does not confirm work.
      </p>
    </main>
  );
}
