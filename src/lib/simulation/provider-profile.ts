import type { ProviderProfile } from "./types";

export type ProviderProfileValidation = { valid: boolean; errors: string[] };

/** Validation is intentionally limited to fields needed for a usable demo profile.
 * Workbook fields that are optional remain optional; no credential verification is implied.
 */
export function validateProviderProfile(profile: ProviderProfile): ProviderProfileValidation {
  const errors: string[] = [];
  if (!profile.displayName.trim()) errors.push("Add a display name.");
  if (!profile.area.trim()) errors.push("Add a primary service area.");
  if (profile.yearsExperience != null && (!Number.isFinite(profile.yearsExperience) || profile.yearsExperience < 0)) errors.push("Years of experience must be zero or greater.");
  if (profile.serviceRadiusKm != null && (!Number.isFinite(profile.serviceRadiusKm) || profile.serviceRadiusKm < 0)) errors.push("Service radius must be zero or greater.");
  if (profile.services.some(service => !service.name.trim())) errors.push("Every service needs a name or must be removed.");
  if (profile.availability?.some(slot => !slot.day.trim() || !slot.timeRange.trim())) errors.push("Every availability entry needs a day and time range.");
  if (profile.availability?.some(slot => slot.start && slot.end && slot.end <= slot.start)) errors.push("Availability end time must be later than its start time.");
  if (profile.skills?.some(skill => !skill.name.trim())) errors.push("Every skill needs a name or must be removed.");
  if (profile.skills?.some(skill => skill.yearsUsingSkill != null && (!Number.isFinite(skill.yearsUsingSkill) || skill.yearsUsingSkill < 0))) errors.push("Years using a skill must be zero or greater.");
  if (profile.portfolio?.some(item => !item.title.trim())) errors.push("Every portfolio entry needs a title or must be removed.");
  return { valid: errors.length === 0, errors };
}

export function createProviderItemId(providerId: string, kind: string) {
  return `${providerId}-${kind}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}
