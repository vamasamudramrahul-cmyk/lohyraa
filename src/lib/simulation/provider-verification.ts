import type { SimulationState } from "./types";

/** Local demo-only review lifecycle. It does not validate identity or qualifications. */
export function submitProviderDemoReview(state: SimulationState, providerId: string, now: string): SimulationState {
  const profile = state.providerProfiles.find(item => item.providerId === providerId);
  if (!profile || !profile.profilePhotoDataUrl || profile.profilePhotoStatus !== "Approved (demo)" || profile.verificationStatus === "Pending demo review" || profile.verificationStatus === "Approved (demo)") return state;
  return {
    ...state,
    providerProfiles: state.providerProfiles.map(item => item.providerId === providerId ? {
      ...item,
      visibility: "Hidden" as const,
      verificationStatus: "Pending demo review",
      profileStatus: "Submitted for demo review",
      verificationSubmittedAt: now,
      updatedAt: now,
    } : item),
  };
}

export function decideProviderDemoReview(state: SimulationState, providerId: string, approved: boolean, now: string): SimulationState {
  const profile = state.providerProfiles.find(item => item.providerId === providerId);
  if (!profile || profile.verificationStatus !== "Pending demo review") return state;
  return {
    ...state,
    providerProfiles: state.providerProfiles.map(item => item.providerId === providerId ? {
      ...item,
      visibility: "Hidden" as const,
      verificationStatus: approved ? "Approved (demo)" : "Not approved (demo)",
      profileStatus: approved ? "Demo review approved" : "Demo review not approved",
      updatedAt: now,
    } : item),
  };
}

export function decideProviderPhotoReview(state: SimulationState, providerId: string, approved: boolean, now: string): SimulationState {
  const profile = state.providerProfiles.find(item => item.providerId === providerId);
  if (!profile?.profilePhotoDataUrl || profile.profilePhotoStatus !== "Pending review") return state;
  return {
    ...state,
    providerProfiles: state.providerProfiles.map(item => item.providerId === providerId ? {
      ...item,
      profilePhotoStatus: approved ? "Approved (demo)" : "Not approved (demo)",
      visibility: "Hidden" as const,
      updatedAt: now,
    } : item),
  };
}

export function canProviderSetPublicVisibility(profile: { verificationStatus?: string; profilePhotoStatus?: string; profilePhotoDataUrl?: string } | undefined): boolean {
  return !!profile?.profilePhotoDataUrl
    && profile.profilePhotoStatus === "Approved (demo)"
    && (profile.verificationStatus === "Approved (demo)" || profile.verificationStatus === "Approved");
}
