import type { Persona, Requirement, SimulationState } from "./types";

export type CreateRequirementInput = {
  title: string;
  category: string;
  description: string;
  locality: string;
  budget: string;
  serviceName?: string;
  quantityOrScope?: string;
  serviceMode?: string;
  frequency?: string;
  urgency?: string;
  additionalNotes?: string;
  budgetRange?: Requirement["budgetRange"];
  availability?: Requirement["availability"];
  preferences?: Requirement["preferences"];
  languages?: string[];
  languagePreferences?: Requirement["languagePreferences"];
};

export function validateRequirementInput(input: CreateRequirementInput): string | undefined {
  if (input.title.trim().length < 5 || input.title.trim().length > 100) return "Title must be between 5 and 100 characters.";
  if (input.description.trim().length < 10 || input.description.trim().length > 2000) return "Description must be between 10 and 2,000 characters.";
  if (!input.category.trim()) return "Choose a service category.";
  if (!input.locality.trim() || input.locality.trim().length > 120) return "Enter a locality (up to 120 characters).";
  if (!input.budget.trim() || input.budget.trim().length > 120) return "Enter an indicative budget (up to 120 characters).";
  if (input.budgetRange && input.budgetRange.minimum != null && input.budgetRange.maximum != null && input.budgetRange.minimum > input.budgetRange.maximum) return "Minimum budget cannot exceed maximum budget.";
  if (input.budgetRange && [input.budgetRange.minimum, input.budgetRange.maximum].some(value => value != null && (!Number.isFinite(value) || value < 0))) return "Budget amounts must be zero or greater.";
  if (input.availability?.some(slot => !slot.day.trim() || !slot.timeRange.trim() || (slot.start && slot.end && slot.end <= slot.start))) return "Each availability slot needs a day and time range, and its end must be after its start.";
  if (input.preferences?.some(item => !item.type.trim() || !item.value.trim())) return "Each service preference needs both a type and a value.";
  return undefined;
}

export function buildRequirementRecord(input: CreateRequirementInput, ownerId: string, id: string, createdAt: string): Requirement {
  return {
    ...input,
    id,
    title: input.title.trim(),
    category: input.category.trim(),
    description: input.description.trim(),
    locality: input.locality.trim(),
    budget: input.budget.trim(),
    owner: ownerId,
    status: "Open",
    createdAt,
    availability: input.availability?.map(slot => ({ ...slot })),
    preferences: input.preferences?.map(item => ({ ...item })),
    languages: input.languages?.filter(Boolean),
    languagePreferences: input.languagePreferences?.map(item => ({ ...item })),
  };
}

export function canViewHirerRequirement(state: SimulationState, persona: Persona | undefined, requirement: Requirement | undefined): boolean {
  if (!persona || !requirement || !state.requirements.some(item => item.id === requirement.id && item.owner === requirement.owner)) return false;
  return persona.role === "admin" || (persona.role === "hirer" && requirement.owner === persona.id);
}

export function getHirerRequirementRecords(state: SimulationState, persona: Persona | undefined): Requirement[] {
  if (!persona || !["hirer", "admin"].includes(persona.role)) return [];
  return state.requirements.filter(requirement => persona.role === "admin" || requirement.owner === persona.id);
}
