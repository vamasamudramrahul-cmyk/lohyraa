import type { Metadata } from "next";
import "./globals.css";
import { SimulationProvider } from "@/lib/simulation/store";
import { PersistenceNotice } from "@/components/simulation/persistence-notice";
export const metadata: Metadata = { title:{default:"LOHYRA.",template:"%s | LOHYRA"},description:"LOHYRA is a simulation-only demonstration." };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SimulationProvider><div className="bg-[#173c3b] px-4 py-2 text-center text-xs font-semibold text-white">LOHYRA. · Simulation only · Fictional data</div><PersistenceNotice />{children}</SimulationProvider></body></html>}
