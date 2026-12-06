import { describe, expect, it } from "vitest";
import { initialState } from "./seed";
import { canProviderSetPublicVisibility, decideProviderDemoReview, decideProviderPhotoReview, submitProviderDemoReview } from "./provider-verification";

describe("provider demo review lifecycle", () => {
  const providerId = initialState.providerProfiles[0].providerId;
  const photoApprovedState = {
    ...initialState,
    providerProfiles: initialState.providerProfiles.map((profile, index) => index === 0 ? {
      ...profile,
      profilePhotoDataUrl: "data:image/png;base64,ZmFrZQ==",
      profilePhotoStatus: "Approved (demo)" as const,
    } : profile),
  };
  it("submits an existing profile to the local demo review queue and keeps it hidden", () => {
    const result = submitProviderDemoReview(photoApprovedState, providerId, "2026-12-04T12:00:00.000Z");
    const profile = result.providerProfiles.find(item => item.providerId === providerId)!;
    expect(profile.verificationStatus).toBe("Pending demo review");
    expect(profile.visibility).toBe("Hidden");
    expect(profile.verificationSubmittedAt).toBe("2026-12-04T12:00:00.000Z");
  });
  it("does not create duplicate pending submissions", () => {
    const pending = submitProviderDemoReview(photoApprovedState, providerId, "2026-12-04T12:00:00.000Z");
    expect(submitProviderDemoReview(pending, providerId, "2026-12-04T13:00:00.000Z")).toBe(pending);
  });
  it("allows Admin to approve only a pending demo review", () => {
    const pending = submitProviderDemoReview(photoApprovedState, providerId, "2026-12-04T12:00:00.000Z");
    const approved = decideProviderDemoReview(pending, providerId, true, "2026-12-04T13:00:00.000Z");
    const profile = approved.providerProfiles.find(item => item.providerId === providerId)!;
    expect(profile.verificationStatus).toBe("Approved (demo)");
    // Admin approval must not publish the profile automatically. It should
    // make the Provider eligible to opt in using the separate visibility control.
    expect(profile.visibility).toBe("Hidden");
    expect(canProviderSetPublicVisibility(profile)).toBe(true);
    expect(decideProviderDemoReview(initialState, providerId, true, "2026-12-04T13:00:00.000Z")).toBe(initialState);
  });
  it("marks a declined submission without exposing the profile", () => {
    const pending = submitProviderDemoReview(photoApprovedState, providerId, "2026-12-04T12:00:00.000Z");
    const declined = decideProviderDemoReview(pending, providerId, false, "2026-12-04T13:00:00.000Z");
    const profile = declined.providerProfiles.find(item => item.providerId === providerId)!;
    expect(profile.verificationStatus).toBe("Not approved (demo)");
    expect(profile.visibility).toBe("Hidden");
    expect(canProviderSetPublicVisibility(profile)).toBe(false);
  });
  it("requires a saved, admin-approved demo photo before approving profile visibility", () => {
    const withPhoto = { ...initialState, providerProfiles: initialState.providerProfiles.map((profile, index) => index === 0 ? { ...profile, profilePhotoDataUrl: "data:image/png;base64,ZmFrZQ==", profilePhotoStatus: "Pending review" as const } : profile) };
    const approvedPhoto = decideProviderPhotoReview(withPhoto, providerId, true, "2026-12-04T13:00:00.000Z");
    const profile = approvedPhoto.providerProfiles.find(item => item.providerId === providerId)!;
    expect(profile.profilePhotoStatus).toBe("Approved (demo)");
    expect(canProviderSetPublicVisibility({ ...profile, verificationStatus: "Approved (demo)" })).toBe(true);
    expect(decideProviderPhotoReview(withPhoto, providerId, false, "2026-12-04T13:00:00.000Z").providerProfiles.find(item => item.providerId === providerId)?.profilePhotoStatus).toBe("Not approved (demo)");
  });
  it("never permits a non-approved profile or photo to become public", () => {
    expect(canProviderSetPublicVisibility(initialState.providerProfiles[0])).toBe(false);
    expect(canProviderSetPublicVisibility(undefined)).toBe(false);
    expect(canProviderSetPublicVisibility({ verificationStatus: "Approved (demo)", profilePhotoStatus: "Approved (demo)" })).toBe(false);
  });
});
