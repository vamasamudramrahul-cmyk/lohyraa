import { describe, expect, it } from "vitest";
import type { SafetyRecord } from "./types";
import { createSafetyRecord, removeTrustedContact, saveTrustedContact } from "./safety-workflow";

const base: SafetyRecord[] = [
  { id: "c1", ownerId: "p1", kind: "Trusted contact", detail: "", time: "t1", contactName: "A", contactRelationship: "Friend", primary: true },
  { id: "c2", ownerId: "p2", kind: "Trusted contact", detail: "", time: "t2", contactName: "B", contactRelationship: "Family", primary: true },
];
const input = { name: "New Contact", relationship: "Friend", phone: "0000000000", note: "Demo note", primary: true };

describe("local safety workflows", () => {
  it("requires an owner and validates contact fields", () => {
    expect(saveTrustedContact(base, undefined, input, "now", "c3")).toMatchObject({ ok: false, reason: "owner-required" });
    expect(saveTrustedContact(base, "p1", { ...input, name: " " }, "now", "c3")).toMatchObject({ ok: false, reason: "invalid-input" });
  });
  it("enforces three contacts per owner without affecting another persona", () => {
    const three = [...base, { id: "c3", ownerId: "p1", kind: "Trusted contact", detail: "", time: "t3" }, { id: "c4", ownerId: "p1", kind: "Trusted contact", detail: "", time: "t4" }];
    expect(saveTrustedContact(three, "p1", input, "now", "c4")).toMatchObject({ ok: false, reason: "contact-limit" });
    expect(three.find(record => record.id === "c2")?.primary).toBe(true);
  });
  it("sets only one primary contact for the owner and retains other personas", () => {
    const result = saveTrustedContact(base, "p1", input, "now", "c3");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.value.filter(record => record.ownerId === "p1" && record.kind === "Trusted contact" && record.primary)).toHaveLength(1);
    expect(result.value.find(record => record.id === "c2")?.primary).toBe(true);
  });
  it("edits only the owner's contact and preserves its ID and creation time", () => {
    const result = saveTrustedContact(base, "p1", { ...input, primary: false }, "later", "unused", "c1");
    expect(result).toMatchObject({ ok: true });
    if (result.ok) expect(result.value.find(record => record.id === "c1")).toMatchObject({ contactName: "New Contact", time: "t1" });
    expect(saveTrustedContact(base, "p2", input, "now", "x", "c1")).toMatchObject({ ok: false, reason: "not-owner" });
  });
  it("removes only an owned contact", () => {
    expect(removeTrustedContact(base, "p2", "c1")).toMatchObject({ ok: false, reason: "not-owner" });
    const result = removeTrustedContact(base, "p1", "c1");
    expect(result.ok && result.value.map(record => record.id)).toEqual(["c2"]);
  });
  it("creates manual check-ins as local notes without alert or status claims", () => {
    const result = createSafetyRecord([], "p1", { kind: "Manual check-in", detail: "Planning note" }, "now", "s1");
    expect(result).toMatchObject({ ok: true });
    if (result.ok) expect(result.value[0]).toMatchObject({ kind: "Manual check-in", detail: "Planning note", ownerId: "p1" });
    if (result.ok) expect(result.value[0].reviewStatus).toBeUndefined();
  });
  it("creates open reports with their category and reported-account context", () => {
    const result = createSafetyRecord([], "p1", { kind: "User report", detail: "Fictional concern", category: "Privacy concern", reportedAccountId: "p2" }, "now", "s1");
    expect(result.ok && result.value[0]).toMatchObject({ reviewStatus: "Open", detail: "Privacy concern · Reported account: p2 · Fictional concern" });
  });
  it("rejects empty and overlong safety records", () => {
    expect(createSafetyRecord([], "p1", { kind: "Incident report", detail: " " }, "now", "s1")).toMatchObject({ ok: false, reason: "invalid-input" });
    expect(createSafetyRecord([], "p1", { kind: "Incident report", detail: "x".repeat(1001) }, "now", "s1")).toMatchObject({ ok: false, reason: "invalid-input" });
  });
});
