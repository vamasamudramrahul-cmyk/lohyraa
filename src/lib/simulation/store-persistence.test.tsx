import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { SimulationProvider, useSimulation } from "./store";
import { initialState } from "./seed";

const STORAGE_KEY = "lohyra.simulation.v1";

function StoreProbe() {
  const { state, ready, persistenceStatus, selectPersona, reset } = useSimulation();
  return (
    <div>
      <output data-testid="ready">{String(ready)}</output>
      <output data-testid="persistence">{persistenceStatus}</output>
      <output data-testid="persona">{state.activePersonaId ?? "none"}</output>
      <button onClick={() => selectPersona("provider_demo_01")}>Select provider</button>
      <button onClick={() => selectPersona("hirer_demo_01")}>Select hirer</button>
      <button onClick={reset}>Reset demo</button>
    </div>
  );
}

function renderStore() {
  return render(
    <SimulationProvider>
      <StoreProbe />
    </SimulationProvider>
  );
}

describe("simulation store browser persistence integration", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    window.localStorage.clear();
  });

  it("hydrates the saved persona from browser storage", async () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...initialState, activePersonaId: "provider_demo_01" }));

    renderStore();

    await waitFor(() => expect(screen.getByTestId("ready")).toHaveTextContent("true"));
    expect(screen.getByTestId("persona")).toHaveTextContent("provider_demo_01");
    expect(screen.getByTestId("persistence")).toHaveTextContent("available");
  });

  it("persists a persona change and keeps the UI synchronized", async () => {
    renderStore();

    fireEvent.click(screen.getByRole("button", { name: "Select provider" }));

    await waitFor(() => expect(screen.getByTestId("persona")).toHaveTextContent("provider_demo_01"));
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}").activePersonaId).toBe("provider_demo_01");
    expect(screen.getByTestId("persistence")).toHaveTextContent("available");
  });

  it("resets both in-memory and persisted state", async () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...initialState, activePersonaId: "provider_demo_01" }));
    renderStore();
    await waitFor(() => expect(screen.getByTestId("persona")).toHaveTextContent("provider_demo_01"));

    fireEvent.click(screen.getByRole("button", { name: "Reset demo" }));

    expect(screen.getByTestId("persona")).toHaveTextContent("none");
    expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "{}").activePersonaId).toBeNull();
  });

  it("synchronizes state after a cross-tab storage event", async () => {
    renderStore();
    const externalState = { ...initialState, activePersonaId: "hirer_demo_01" };

    window.dispatchEvent(new StorageEvent("storage", {
      key: STORAGE_KEY,
      newValue: JSON.stringify(externalState),
      storageArea: window.localStorage,
    }));

    await waitFor(() => expect(screen.getByTestId("persona")).toHaveTextContent("hirer_demo_01"));
    expect(screen.getByTestId("persistence")).toHaveTextContent("available");
  });

  it("marks persistence unavailable when the localStorage property is blocked", async () => {
    vi.spyOn(window, "localStorage", "get").mockImplementation(() => {
      throw new DOMException("Storage blocked", "SecurityError");
    });

    renderStore();

    await waitFor(() => expect(screen.getByTestId("ready")).toHaveTextContent("true"));
    expect(screen.getByTestId("persistence")).toHaveTextContent("unavailable");
    fireEvent.click(screen.getByRole("button", { name: "Select provider" }));
    expect(screen.getByTestId("persona")).toHaveTextContent("provider_demo_01");
    expect(screen.getByTestId("persistence")).toHaveTextContent("unavailable");
  });

  it("uses the seed state and marks persistence unavailable for malformed saved JSON", async () => {
    window.localStorage.setItem(STORAGE_KEY, "{malformed");

    renderStore();

    await waitFor(() => expect(screen.getByTestId("ready")).toHaveTextContent("true"));
    expect(screen.getByTestId("persona")).toHaveTextContent("none");
    expect(screen.getByTestId("persistence")).toHaveTextContent("unavailable");
  });
});
