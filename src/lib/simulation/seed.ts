import type { Persona, Requirement, SimulationState } from "./types";
import workbook from "./hirer-workbook-data.json";
import providerWorkbook from "./provider-workbook-data.json";

const hirerRows = workbook.hirers;
const providerRows = providerWorkbook.providers;
const providerLocationById = new Map(providerWorkbook.locations.map(row => [row.provider_id, row]));
const locationByHirer = new Map(workbook.locations.map(row => [row.hirer_id, row]));
const budgetByRequirement = new Map(workbook.budgets.map(row => [row.requirement_id, row]));
const numberINR = (value: number | null | undefined) => value == null ? null : new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(value);
const budgetLabel = (row: typeof workbook.budgets[number] | undefined) => {
  if (!row) return "Budget not specified";
  const min = numberINR(row.minimum_amount), max = numberINR(row.maximum_amount);
  const amount = min && max ? `₹${min}–₹${max}` : min ? `From ₹${min}` : max ? `Up to ₹${max}` : "Flexible budget";
  return `${amount} ${row.budget_unit.toLowerCase()}`;
};

export const HIRER_WORKBOOK_DATA = workbook;
export const PERSONAS: Persona[] = [
  ...providerRows.map(row => {
    const location = providerLocationById.get(row.provider_id);
    return {
      id: `provider_demo_${String(Number(row.provider_id.slice(-3))).padStart(2, "0")}`,
      name: row.full_name, role: "provider" as const,
      locality: location?.locality ?? "Hyderabad", ageRange: row.age_range ?? undefined,
      headline: row.headline, about: row.about, primaryCategory: row.primary_category,
      yearsExperience: row.years_experience, languages: row.languages ? row.languages.split(",").map(value => value.trim()) : [],
      profileStatus: row.profile_status, verificationStatus: row.verification_status,
      demoData: row.demo_data, internalNotes: row.internal_notes,
    };
  }),
  ...hirerRows.map(row => ({
    id: `hirer_demo_${String(Number(row.hirer_id.slice(-3))).padStart(2, "0")}`,
    name: row.full_name,
    role: "hirer" as const,
    locality: locationByHirer.get(row.hirer_id)?.locality ?? "Hyderabad",
    ageRange: row.age_range ?? undefined,
    headline: row.profile_headline,
    about: row.about,
    customerType: row.customer_type,
    languages: row.languages ? row.languages.split(",").map(value => value.trim()) : [],
    languagePreferences: workbook.languages.filter(item => item.hirer_id === row.hirer_id).map(item => ({ language: item.language, level: item.preference_level, notes: item.notes ?? undefined })),
    preferredServiceRadiusKm: locationByHirer.get(row.hirer_id)?.preferred_service_radius_km ?? undefined,
    locationNotes: locationByHirer.get(row.hirer_id)?.location_notes ?? undefined,
    profileStatus: row.profile_status,
    demoData: row.demo_data,
    internalNotes: row.internal_notes,
  })),
  {id:"admin_demo_01",name:"LOHYRA Demo Moderator",role:"admin",locality:"Demo workspace"}
];

const requirements: Requirement[] = workbook.requirements.map(row => {
  const location = locationByHirer.get(row.hirer_id);
  const budget = budgetByRequirement.get(row.requirement_id);
  return {
    id: row.requirement_id, title: row.requirement_title, category: row.category,
    description: row.description, locality: location?.locality ?? "Hyderabad",
    budget: budgetLabel(budget), owner: `hirer_demo_${String(Number(row.hirer_id.slice(-3))).padStart(2, "0")}`,
    status: row.requirement_status === "Closed" ? "Closed" : "Open",
    createdAt: "Workbook V1.0 · fictional draft", serviceName: row.service_name,
    quantityOrScope: row.quantity_or_scope ?? undefined, serviceMode: row.service_mode ?? undefined,
    frequency: row.frequency ?? undefined, urgency: row.urgency ?? undefined,
    additionalNotes: row.additional_notes ?? undefined,
    budgetRange: budget ? { minimum: budget.minimum_amount, maximum: budget.maximum_amount, currency: budget.currency, unit: budget.budget_unit, flexibility: budget.budget_flexibility ?? undefined, notes: budget.budget_notes ?? undefined } : undefined,
    availability: workbook.availability.filter(item => item.requirement_id === row.requirement_id).map(item => ({ day: item.day, timeRange: item.time_range, start: item.preferred_start_time ?? undefined, end: item.preferred_end_time ?? undefined, flexible: item.flexible === "Yes", notes: item.availability_notes ?? undefined })),
    preferences: workbook.preferences.filter(item => item.requirement_id === row.requirement_id).map(item => ({ type: item.preference_type, value: item.preference_value, importance: item.importance ?? undefined, notes: item.notes ?? undefined })),
    languages: workbook.languages.filter(item => item.hirer_id === row.hirer_id).map(item => item.language),
    languagePreferences: workbook.languages.filter(item => item.hirer_id === row.hirer_id).map(item => ({ language: item.language, level: item.preference_level, notes: item.notes ?? undefined })),
  };
});

export const initialState: SimulationState = {
 version:1, activePersonaId:null, reviews:[], requirements, applications:[],
 bookings:[], messages:[], messageReports:[], notices:[],
 safety:[],
 moderation:[],
 providerProfiles: providerRows.map(row => {
   const location = providerLocationById.get(row.provider_id);
   const providerId = `provider_demo_${String(Number(row.provider_id.slice(-3))).padStart(2, "0")}`;
   const services = providerWorkbook.services.filter(item => item.provider_id === row.provider_id);
   return {
     providerId, displayName: row.display_name, bio: row.about,
     area: location?.locality ?? "Hyderabad", visibility: row.visibility === "Visible" ? "Visible" as const : "Hidden" as const,
     updatedAt: "Provider Workbook V1.0 · fictional demo seed", sourceWorkbookVersion: "provider-workbook-v1.0-replacement-2026-12-02",
     ageRange: row.age_range ?? undefined, headline: row.headline, yearsExperience: row.years_experience,
     primaryCategory: row.primary_category, languages: row.languages ? row.languages.split(",").map(value => value.trim()) : [],
     verificationStatus: row.verification_status, profileStatus: row.profile_status,
     serviceRadiusKm: location?.service_radius_km ?? undefined, locationNotes: location?.locality_notes ?? undefined,
     services: services.map(item => ({
       id: item.service_id, name: item.service_name, category: item.category,
       description: item.description, price: `₹${Number(item.price_amount).toLocaleString("en-IN")} ${item.pricing_unit}`,
       priceType: item.price_negotiability === "Negotiable" ? "Negotiable" as const : item.price_negotiability === "Starting from" ? "Starting from" as const : item.price_negotiability === "Depends on service" ? "Depends on service" as const : "Fixed" as const,
       mode: item.service_mode, available: item.active === "Yes",
     })),
     availability: providerWorkbook.availability.filter(item => item.provider_id === row.provider_id).map(item => ({ id: item.availability_id, day: item.day, timeRange: item.time_range, start: item.start_time ?? undefined, end: item.end_time ?? undefined, flexible: item.flexible === "Yes", advanceNotice: item.advance_booking_notice ?? undefined, notes: item.availability_notes ?? undefined })),
     skills: providerWorkbook.skills.filter(item => item.provider_id === row.provider_id).map(item => ({ id: item.skill_id, name: item.skill_name, level: item.skill_level ?? undefined, qualificationType: item.qualification_type ?? undefined, qualificationDescription: item.qualification_description ?? undefined, yearsUsingSkill: item.years_using_skill ?? undefined })),
     portfolio: providerWorkbook.portfolio.filter(item => item.provider_id === row.provider_id).map(item => ({ id: item.portfolio_id, type: item.portfolio_type, title: item.title, description: item.description, demoSample: item.is_demo_sample === true, permissionStatus: item.permission_status ?? undefined })),
     internalNotes: row.internal_notes ?? undefined,
   };
 }), payments:[], disputeCases:[], activity:[], adminActions:[]
};
