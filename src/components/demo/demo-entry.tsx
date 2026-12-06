"use client";


import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Brand } from "@/components/brand";
import { PERSONAS } from "@/lib/simulation/seed";
import { useSimulation } from "@/lib/simulation/store";
import type { DemoRole } from "@/lib/simulation/types";

const ROLE_COPY: Record<DemoRole, string> = {
  provider: "Offer skills",
  hirer: "Find services",
  admin: "Moderate demo",
};

export function DemoEntry() {
  const router = useRouter();
  const { selectPersona } = useSimulation();
  const [role, setRole] = useState<DemoRole>("provider");
  const [selected, setSelected] = useState("");
  const personas = useMemo(
    () => PERSONAS.filter((persona) => persona.role === role),
    [role],
  );

  function enter() {
    if (!selected) return;
    selectPersona(selected);
    router.push(
      role === "provider"
        ? "/provider/dashboard"
        : role === "hirer"
          ? "/hirer/dashboard"
          : "/admin",
    );
  }

  return (
    <main className="lohyra-home">
      <header className="lohyra-header">
        <Brand />

      </header>

      <section className="lohyra-hero" aria-labelledby="lohyra-hero-title">
        <div className="lohyra-hero-copy">
          <span className="lohyra-eyebrow">
            Local skills. Flexible opportunities.
          </span>
          <h1 id="lohyra-hero-title">
            Your skills deserve <span>a bigger stage.</span>
          </h1>
          <p className="lohyra-hero-description">
            Discover nearby services, connect with local customers and explore
            a local-first opportunity marketplace.
          </p>

          <div className="lohyra-journey-points" aria-label="LOHYRA journey">
            {[
              ["01", "Discover"],
              ["02", "Connect"],
              ["03", "Grow"],
            ].map(([number, title]) => (
              <article className="lohyra-journey-card" key={number}>
                <strong>{number}</strong>
                <span>{title}</span>
              </article>
            ))}
          </div>

          <p className="lohyra-fictional-note">
            All personas, listings and activity are fictional demonstration
            data.
          </p>
        </div>

        <section
          className="lohyra-selection-panel"
          aria-labelledby="lohyra-panel-title"
        >
          <p className="lohyra-panel-kicker">WELCOME TO LOHYRA</p>
          <h2 id="lohyra-panel-title">Choose a demo journey</h2>
          <p className="lohyra-panel-description">
            This selects a fictional demonstration persona. It is not real
            authentication.
          </p>

          <div className="lohyra-role-options" role="group" aria-label="Choose demo role">
            {(["provider", "hirer", "admin"] as const).map((candidateRole) => {
              const active = role === candidateRole;
              return (
                <button
                  key={candidateRole}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setRole(candidateRole);
                    setSelected("");
                  }}
                  className={`lohyra-role-option${active ? " is-active" : ""}`}
                >
                  <strong>{candidateRole}</strong>
                  <small>{ROLE_COPY[candidateRole]}</small>
                </button>
              );
            })}
          </div>

          <label className="lohyra-persona-label" htmlFor="persona">
            Select fictional persona
          </label>
          <select
            id="persona"
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            className="lohyra-persona-select"
          >
            <option value="">Choose a {role} persona</option>
            {personas.map((persona) => (
              <option key={persona.id} value={persona.id}>
                {persona.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={!selected}
            onClick={enter}
            className="lohyra-primary-button"
          >
            Enter simulated {role} workspace
          </button>
          <p className="lohyra-panel-footnote">
            No password, OTP, identity check or external service is used.
          </p>
        </section>
      </section>

      <footer className="lohyra-footer">
        <Link href="/" className="lohyra-footer-brand">
          LOHYRA.
        </Link>

        <p className="lohyra-footer-disclaimer">
          Fictional simulation · No real services or transactions
          are represented.
        </p>
      </footer>
    </main>
  );
}
