import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { validateProviderProfile } from "./provider-profile";
import { getPublicProviderProfile } from "./selectors";

describe("provider profile validation", () => {
  const profile = initialState.providerProfiles[0];
  it("accepts a workbook-seeded provider profile", () => {
    expect(validateProviderProfile(profile)).toEqual({ valid: true, errors: [] });
  });
  it("requires a display name and service area", () => {
    const result = validateProviderProfile({ ...profile, displayName: " ", area: "" });
    expect(result.valid).toBe(false);
    expect(result.errors).toContain("Add a display name.");
    expect(result.errors).toContain("Add a primary service area.");
  });
  it("rejects negative experience and service radius", () => {
    const result = validateProviderProfile({ ...profile, yearsExperience: -1, serviceRadiusKm: -2 });
    expect(result.errors).toContain("Years of experience must be zero or greater.");
    expect(result.errors).toContain("Service radius must be zero or greater.");
  });
  it("rejects blank names in editable repeated records", () => {
    const result = validateProviderProfile({ ...profile, services: [{ ...profile.services[0], name: " " }] });
    expect(result.errors).toContain("Every service needs a name or must be removed.");
  });
  it("rejects invalid availability ranges and negative skill experience", () => {
    const result = validateProviderProfile({
      ...profile,
      availability: [{ id: "slot", day: "Monday", timeRange: "10:00–09:00", start: "10:00", end: "09:00" }],
      skills: [{ id: "skill", name: "Teaching", yearsUsingSkill: -1 }],
    });
    expect(result.errors).toContain("Availability end time must be later than its start time.");
    expect(result.errors).toContain("Years using a skill must be zero or greater.");
  });
  it("keeps optional workbook fields optional", () => {
    const result = validateProviderProfile({ ...profile, availability: undefined, skills: undefined, portfolio: undefined, yearsExperience: undefined, serviceRadiusKm: undefined });
    expect(result.valid).toBe(true);
  });
  it("does not expose a hidden provider profile", () => {
    expect(getPublicProviderProfile({ ...initialState, providerProfiles: [{ ...profile, visibility: "Hidden", verificationStatus: "Approved (demo)", profilePhotoDataUrl: "data:image/png;base64,ZmFrZQ==", profilePhotoStatus: "Approved (demo)" }] }, profile.providerId)).toBeUndefined();
  });
  it("allows the selected Provider owner to preview their own hidden profile", () => {
    const hidden = { ...profile, visibility: "Hidden" as const };
    const result = getPublicProviderProfile({ ...initialState, providerProfiles: [hidden] }, profile.providerId, true);
    expect(result?.id).toBe(profile.providerId);
  });
  it("does not expose a visible profile before simulated approval", () => {
    expect(getPublicProviderProfile({ ...initialState, providerProfiles: [{ ...profile, visibility: "Visible", verificationStatus: "Not verified" }] }, profile.providerId)).toBeUndefined();
  });
  it("reflects saved profile edits in the public profile preview", () => {
    const edited = { ...profile, visibility: "Visible" as const, verificationStatus: "Approved (demo)", profilePhotoDataUrl: "data:image/png;base64,ZmFrZQ==", profilePhotoStatus: "Approved (demo)" as const, displayName: "Updated demo provider", yearsExperience: 9, languages: ["Telugu"], skills: [{ id: "skill-x", name: "Updated skill" }], portfolio: [{ id: "port-x", type: "Demo", title: "Updated sample", description: "Demo", demoSample: true }], services: [{ ...profile.services[0], name: "Updated service", price: "Negotiable", priceType: "Negotiable" as const }] };
    const result = getPublicProviderProfile({ ...initialState, providerProfiles: [edited] }, profile.providerId);
    expect(result?.name).toBe("Updated demo provider");
    expect(result?.experience).toBe(9);
    expect(result?.languages).toEqual(["Telugu"]);
    expect(result?.skills).toEqual(["Updated skill"]);
    expect(result?.portfolio).toEqual(["Updated sample"]);
    expect(result?.service).toBe("Updated service");
    expect(result?.priceLabel).toBe("Negotiable");
  });
});
