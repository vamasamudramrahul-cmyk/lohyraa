"use client";
import { useSimulation } from "@/lib/simulation/store";

/** Makes browser-local persistence failures visible without implying server storage. */
export function PersistenceNotice() {
  const { ready, persistenceStatus } = useSimulation();
  if (!ready || persistenceStatus !== "unavailable") return null;
  return (
    <div role="alert" aria-live="assertive" className="border-b border-rose-300 bg-rose-50 px-4 py-2 text-center text-xs font-semibold text-rose-900">
      Browser storage is unavailable. Changes may remain only until this page session ends; this demo does not use a server database.
    </div>
  );
}
