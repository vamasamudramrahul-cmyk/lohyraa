import { describe, expect, it } from "vitest";
import { filterDiscoveryListings, parseDiscoveryPrice, type DiscoveryFilters, type DiscoveryListing } from "./discovery";

const listings: DiscoveryListing[] = [
  { id: "p1", serviceId: "s1", name: "Asha", category: "Home Tuition", service: "Maths tuition", area: "Kukatpally", price: 500, priceLabel: "₹500", experience: 4, skills: ["Mathematics"], available: true },
  { id: "p2", serviceId: "s2", name: "Bina", category: "Tailoring", service: "Blouse stitching", area: "Miyapur", price: null, priceLabel: "Negotiable", experience: 7, skills: ["Stitching"], available: false },
  { id: "p3", serviceId: "s3", name: "Chaya", category: "Home Tuition", service: "Science tuition", area: "KPHB", price: 300, priceLabel: "₹300", experience: 2, skills: ["Science"], available: true },
];
const defaults: DiscoveryFilters = { category: "All services", query: "", maximumPrice: "", availability: "all", minimumExperience: "0", skill: "", sort: "recommended" };

describe("discovery filtering", () => {
  it("treats negotiable prices as unknown, not zero", () => {
    expect(parseDiscoveryPrice("Negotiable", "Negotiable")).toBeNull();
    expect(parseDiscoveryPrice("₹1,250 per session", "Fixed")).toBe(1250);
  });
  it("does not include unknown prices in a maximum-price filter", () => {
    expect(filterDiscoveryListings(listings, { ...defaults, maximumPrice: "500" }).map((item) => item.id)).toEqual(["p1", "p3"]);
  });
  it("sorts known prices ascending and unknown prices last", () => {
    expect(filterDiscoveryListings(listings, { ...defaults, sort: "price-low" }).map((item) => item.id)).toEqual(["p3", "p1", "p2"]);
  });
  it("combines category, availability, experience and skill filters", () => {
    expect(filterDiscoveryListings(listings, { ...defaults, category: "Home Tuition", availability: "available", minimumExperience: "3", skill: "math" }).map((item) => item.id)).toEqual(["p1"]);
  });
  it("trims search text and returns an empty result for unmatched terms", () => {
    expect(filterDiscoveryListings(listings, { ...defaults, query: "  ASHA  " }).map((item) => item.id)).toEqual(["p1"]);
    expect(filterDiscoveryListings(listings, { ...defaults, query: "not a service" })).toEqual([]);
  });
});
