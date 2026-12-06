import { describe, expect, it } from "vitest";
import { validateBookingProposal } from "./booking-proposal";

describe("booking proposal validation", () => {
  const valid = { date: "2026-12-08", start: "10:00", end: "11:00", price: 600, notes: "Updated schedule" };
  it("accepts a coherent proposal", () => expect(validateBookingProposal(valid)).toEqual([]));
  it("rejects malformed dates and times", () => {
    expect(validateBookingProposal({ ...valid, date: "not-a-date", start: "25:00", end: "xx" })).toEqual(expect.arrayContaining(["Choose a valid service date.", "Choose a valid start time.", "Choose a valid end time."]));
  });
  it("rejects an end time that is not later than the start", () => expect(validateBookingProposal({ ...valid, start: "12:00", end: "11:00" })).toContain("End time must be later than start time."));
  it("rejects zero, negative and non-finite prices", () => {
    expect(validateBookingProposal({ ...valid, price: 0 })).toContain("Enter a price greater than zero.");
    expect(validateBookingProposal({ ...valid, price: Number.NaN })).toContain("Enter a price greater than zero.");
  });
});
