import { describe, expect, it } from "vitest";
import { buildRequirementRecord, canViewHirerRequirement, getHirerRequirementRecords, validateRequirementInput } from "./requirement-workflow";
import { initialState, PERSONAS } from "./seed";
import type { CreateRequirementInput } from "./requirement-workflow";

const validInput: CreateRequirementInput = {
  title: "Weekend mathematics tutor",
  category: "Home Tuition",
  description: "Need regular weekend support for mathematics and science.",
  locality: "Balanagar",
  budget: "₹500–₹700 per session",
  serviceName: "Mathematics tutoring",
  quantityOrScope: "Class 8 mathematics and science",
  serviceMode: "At hirer location",
  frequency: "Weekly",
  urgency: "Within 1 week",
  budgetRange: { minimum: 500, maximum: 700, currency: "INR", unit: "per session" },
  availability: [{ day: "Saturday", timeRange: "09:00–11:00", start: "09:00", end: "11:00", flexible: false }],
  preferences: [{ type: "Language", value: "Hindi and English", importance: "Preferred" }],
  languages: ["Hindi", "English"],
};

describe("Hirer requirement workflow", () => {
  it("validates structured requirements and budget bounds", () => {
    expect(validateRequirementInput(validInput)).toBeUndefined();
    expect(validateRequirementInput({ ...validInput, budgetRange: { minimum: 900, maximum: 500, currency: "INR", unit: "session" } })).toContain("Minimum budget");
    expect(validateRequirementInput({ ...validInput, availability: [{ day: "Saturday", timeRange: "09:00–10:00", start: "10:00", end: "09:00" }] })).toContain("end must be after");
    expect(validateRequirementInput({ ...validInput, preferences: [{ type: "", value: "" }] })).toContain("preference");
  });

  it("creates an owned, open requirement while retaining structured fields", () => {
    const record = buildRequirementRecord(validInput, "hirer_demo_02", "REQ-NEW-1", "2026-12-05T10:00:00.000Z");
    expect(record).toMatchObject({ id: "REQ-NEW-1", owner: "hirer_demo_02", status: "Open", serviceName: "Mathematics tutoring", frequency: "Weekly" });
    expect(record.availability).toHaveLength(1);
    expect(record.preferences).toHaveLength(1);
  });

  it("scopes Hirer requirement records to the active owner and gives Admin the moderator view", () => {
    const hirerOne = PERSONAS.find(persona => persona.id === "hirer_demo_01");
    const hirerTwo = PERSONAS.find(persona => persona.id === "hirer_demo_02");
    const admin = PERSONAS.find(persona => persona.role === "admin");
    expect(getHirerRequirementRecords(initialState, hirerOne).every(item => item.owner === "hirer_demo_01")).toBe(true);
    expect(getHirerRequirementRecords(initialState, hirerTwo).every(item => item.owner === "hirer_demo_02")).toBe(true);
    expect(getHirerRequirementRecords(initialState, admin)).toHaveLength(initialState.requirements.length);
    expect(getHirerRequirementRecords(initialState, undefined)).toHaveLength(0);
  });

  it("does not expose another Hirer's requirement detail to a different Hirer or Provider", () => {
    const requirement = initialState.requirements[0];
    const owner = PERSONAS.find(persona => persona.id === requirement.owner);
    const otherHirer = PERSONAS.find(persona => persona.role === "hirer" && persona.id !== requirement.owner);
    const provider = PERSONAS.find(persona => persona.role === "provider");
    const admin = PERSONAS.find(persona => persona.role === "admin");
    expect(canViewHirerRequirement(initialState, owner, requirement)).toBe(true);
    expect(canViewHirerRequirement(initialState, otherHirer, requirement)).toBe(false);
    expect(canViewHirerRequirement(initialState, provider, requirement)).toBe(false);
    expect(canViewHirerRequirement(initialState, admin, requirement)).toBe(true);
  });
});
