import React from "react";
import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SimulationProvider } from "@/lib/simulation/store";
import { DemoEntry } from "./demo-entry";

const { mockPush } = vi.hoisted(() => ({
  mockPush: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({
    push: mockPush,
    replace: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
    prefetch: vi.fn(),
  }),
}));

function renderDemoEntry() {
  return render(
    <SimulationProvider>
      <DemoEntry />
    </SimulationProvider>
  );
}

describe("DemoEntry simulation", () => {
  it("renders LOHYRA simulation entry", () => {
    renderDemoEntry();

    expect(screen.getByText("Choose a demo journey")).toBeInTheDocument();
    expect(screen.getByLabelText("Select fictional persona")).toBeInTheDocument();
  });

  it("allows switching to hirer personas", () => {
    renderDemoEntry();

    fireEvent.click(screen.getByRole("button", { name: /hirer/i }));

    expect(screen.getByText("Choose a hirer persona")).toBeInTheDocument();
  });

  it("offers the simulated admin moderation journey", () => {
    renderDemoEntry();

    fireEvent.click(screen.getByRole("button", { name: /admin/i }));

    expect(screen.getByText("Choose a admin persona")).toBeInTheDocument();
  });

  it("selects a demo persona and navigates to the matching workspace", () => {
    renderDemoEntry();

    const personaSelect = screen.getByLabelText("Select fictional persona");
    const providerOption = (personaSelect as HTMLSelectElement).options[1];
    expect(providerOption).toBeDefined();

    fireEvent.change(personaSelect, { target: { value: providerOption.value } });
    fireEvent.click(screen.getByRole("button", { name: /enter simulated provider workspace/i }));

    expect(mockPush).toHaveBeenCalledWith("/provider/dashboard");
  });
});
