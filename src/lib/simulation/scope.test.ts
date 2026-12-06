import { describe, expect, it } from "vitest";
import { DEMO_PROVIDERS } from "./providers";
import { HIRER_WORKBOOK_DATA, initialState, PERSONAS } from "./seed";
import type { Notice, SafetyRecord } from "./types";
import { clearPrimaryContact, markAllNoticesRead, markNoticeRead, markSafetyRecordReviewed, noticesForPersona, safetyForPersona, trustedContactsForPersona } from "./scope";

describe("simulation persona ownership", () => {
  it("keeps all twenty workbook provider profiles complete and evenly distributed across approved categories", () => {
    expect(DEMO_PROVIDERS).toHaveLength(20);
    const counts = Object.fromEntries(["Home Tuition", "Tailoring", "Cooking", "Beauty Services"].map(category => [
      category, DEMO_PROVIDERS.filter(provider => provider.category === category).length
    ]));
    expect(counts).toEqual({ "Home Tuition": 5, Tailoring: 5, Cooking: 5, "Beauty Services": 5 });
    for (const provider of DEMO_PROVIDERS) {
      expect(provider.name).toBeTruthy();
      expect(provider.intro.length).toBeGreaterThan(40);
      expect(provider.skills.length).toBeGreaterThanOrEqual(3);
      expect(provider.languages.length).toBeGreaterThan(0);
      expect(provider.services.length).toBeGreaterThanOrEqual(2);
      expect(new Set(provider.services.map(service => service.name)).size).toBe(provider.services.length);
      expect(provider.portfolio.length).toBeGreaterThanOrEqual(1);
    }
  });

  it("scopes trusted contacts and safety records to the selected persona", () => {
    const records: SafetyRecord[] = [
      { id: "a", ownerId: "provider_demo_01", kind: "Trusted contact", detail: "A", time: "now" },
      { id: "b", ownerId: "provider_demo_02", kind: "Trusted contact", detail: "B", time: "now" },
      { id: "c", ownerId: "provider_demo_01", kind: "Manual check-in", detail: "C", time: "now" }
    ];
    expect(safetyForPersona(records, "provider_demo_01").map(x => x.id)).toEqual(["a", "c"]);
    expect(trustedContactsForPersona(records, "provider_demo_01").map(x => x.id)).toEqual(["a"]);
    expect(trustedContactsForPersona(records, "provider_demo_02").map(x => x.id)).toEqual(["b"]);
    expect(safetyForPersona(records, undefined)).toEqual([]);
  });

  it("clears a persona's previous primary contact without changing another persona's records", () => {
    const records: SafetyRecord[] = [
      { id: "a", ownerId: "provider_demo_01", kind: "Trusted contact", detail: "A", time: "now", primary: true },
      { id: "b", ownerId: "provider_demo_01", kind: "Trusted contact", detail: "B", time: "now", primary: false },
      { id: "c", ownerId: "provider_demo_02", kind: "Trusted contact", detail: "C", time: "now", primary: true }
    ];
    const next = clearPrimaryContact(records, "provider_demo_01");
    expect(next.filter(x => x.ownerId === "provider_demo_01" && x.primary)).toHaveLength(0);
    expect(next.find(x => x.id === "c")?.primary).toBe(true);
  });

  it("delivers notifications only to their recorded recipient", () => {
    const notices: Notice[] = [
      { id: "n1", recipientId: "hirer_demo_01", title: "One", body: "One", read: false },
      { id: "n2", recipientId: "hirer_demo_02", title: "Two", body: "Two", read: false }
    ];
    expect(noticesForPersona(notices, "hirer_demo_01").map(x => x.id)).toEqual(["n1"]);
    expect(noticesForPersona(notices, "provider_demo_01")).toEqual([]);
    expect(noticesForPersona(notices, undefined)).toEqual([]);
  });

  it("marks only the selected recipient's notification as read", () => {
    const notices: Notice[] = [
      { id: "n1", recipientId: "hirer_demo_01", title: "One", body: "One", read: false },
      { id: "n2", recipientId: "hirer_demo_02", title: "Two", body: "Two", read: false }
    ];
    const next = markNoticeRead(notices, "n1", "hirer_demo_01");
    expect(next[0].read).toBe(true);
    expect(next[1].read).toBe(false);
    expect(markNoticeRead(notices, "n1", undefined)).toBe(notices);
  });

  it("marks all and only one persona's unread notices as read", () => {
    const notices: Notice[] = [
      { id: "n1", recipientId: "hirer_demo_01", title: "One", body: "One", read: false },
      { id: "n2", recipientId: "hirer_demo_01", title: "Two", body: "Two", read: true },
      { id: "n3", recipientId: "hirer_demo_02", title: "Three", body: "Three", read: false }
    ];
    const next = markAllNoticesRead(notices, "hirer_demo_01");
    expect(next.map(item=>item.read)).toEqual([true, true, false]);
    expect(markAllNoticesRead(notices, undefined)).toBe(notices);
  });

  it("records safety report review without changing unrelated records or implying enforcement", () => {
    const records: SafetyRecord[] = [
      { id: "report-1", ownerId: "provider_demo_01", kind: "User report", detail: "Concern", time: "now" },
      { id: "contact-1", ownerId: "provider_demo_01", kind: "Trusted contact", detail: "Contact", time: "now" },
      { id: "report-2", ownerId: "provider_demo_02", kind: "Incident report", detail: "Other", time: "now", reviewStatus: "Reviewed" }
    ];
    const next = markSafetyRecordReviewed(records, "report-1", "review-time");
    expect(next[0]).toMatchObject({ reviewStatus: "Reviewed", reviewedAt: "review-time" });
    expect(next[1]).toEqual(records[1]);
    expect(next[2]).toEqual(records[2]);
    expect(markSafetyRecordReviewed(next, "report-1", "later")[0].reviewedAt).toBe("review-time");
  });

  it("keeps the approved fictional persona catalogue counts", () => {
    expect(PERSONAS.filter(p => p.role === "provider")).toHaveLength(20);
    expect(PERSONAS.filter(p => p.role === "hirer")).toHaveLength(10);
    expect(initialState.notices.every(n => !!n.recipientId)).toBe(true);
    expect(initialState.safety.every(s => !!s.ownerId)).toBe(true);
    expect(initialState.requirements).toHaveLength(14);
    expect(initialState.bookings).toHaveLength(0);
    expect(initialState.applications).toHaveLength(0);
    expect(initialState.notices).toHaveLength(0);
    expect(initialState.requirements.every(requirement => requirement.status === "Open")).toBe(true);
    expect(initialState.requirements.every(requirement => PERSONAS.some(persona => persona.id === requirement.owner && persona.role === "hirer"))).toBe(true);
    expect(initialState.providerProfiles).toHaveLength(20);
    expect(initialState.providerProfiles.every(profile => profile.visibility === "Hidden")).toBe(true);
    expect(initialState.providerProfiles.every(profile => profile.profileStatus === "Draft")).toBe(true);
    expect(initialState.providerProfiles.reduce((total, profile) => total + profile.services.length, 0)).toBe(60);
    expect(initialState.providerProfiles.reduce((total, profile) => total + (profile.availability?.length ?? 0), 0)).toBe(100);
    expect(initialState.providerProfiles.flatMap(profile => profile.services).filter(service => service.priceType === "Depends on service")).toHaveLength(4);
    expect(HIRER_WORKBOOK_DATA.locations).toHaveLength(10);
    expect(HIRER_WORKBOOK_DATA.budgets).toHaveLength(14);
    expect(HIRER_WORKBOOK_DATA.availability).toHaveLength(37);
    expect(HIRER_WORKBOOK_DATA.preferences).toHaveLength(49);
    expect(HIRER_WORKBOOK_DATA.languages).toHaveLength(30);
    expect(initialState.requirements.every(requirement => requirement.budgetRange?.currency === "INR" && (requirement.availability?.length ?? 0) > 0)).toBe(true);
  });
});
