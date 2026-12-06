import Link from "next/link";
import { SafetyDemo, SafetyHistory } from "@/components/simulation/safety";

export default function ProviderSafetyPage() {
  return <>
    <SafetyDemo kind="report" />
    <div className="mx-auto max-w-6xl px-4 pb-5">
      <nav aria-label="Provider safety resources" className="flex flex-wrap gap-3 text-sm">
        <Link className="underline" href="/safety">Safety Centre</Link>
        <Link className="underline" href="/safety/contacts">Trusted contacts</Link>
        <Link className="underline" href="/safety/checkins">Manual check-ins</Link>
        <Link className="underline" href="/safety/incidents">Incident reporting</Link>
        <Link className="underline" href="/safety/guidelines">Safety guidelines</Link>
      </nav>
    </div>
    <div className="mx-auto max-w-6xl px-4 pb-8"><SafetyHistory /></div>
  </>;
}
