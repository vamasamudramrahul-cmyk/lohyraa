import React from "react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { SimulationProvider } from "@/lib/simulation/store";
import { initialState } from "@/lib/simulation/seed";
import { ProviderProfileManagement } from "./profile-management";

const STORAGE_KEY = "lohyra.simulation.v1";

describe("Provider profile automatic persistence", () => {
  beforeEach(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...initialState, activePersonaId: "provider_demo_01" }));
  });
  afterEach(() => window.localStorage.clear());

  it("persists a field edit without requiring a Save click", async () => {
    render(<SimulationProvider><ProviderProfileManagement /></SimulationProvider>);
    const displayName = await screen.findByLabelText("Display name");
    fireEvent.change(displayName, { target: { value: "Auto-saved Provider" } });

    await waitFor(() => {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}");
      expect(saved.providerProfiles.find((profile: { providerId: string }) => profile.providerId === "provider_demo_01")?.displayName).toBe("Auto-saved Provider");
    });
  });
});
