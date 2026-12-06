export type DiscoveryListing = {
  id: string;
  serviceId: string;
  initials?: string;
  name: string;
  category: string;
  service: string;
  area: string;
  price: number | null;
  priceLabel: string;
  experience: number;
  skills: string[];
  available: boolean;
};

export type DiscoveryFilters = {
  category: string;
  query: string;
  maximumPrice: string;
  availability: "all" | "available" | "unavailable";
  minimumExperience: string;
  skill: string;
  sort: "recommended" | "price-low" | "experience";
};

/** A negotiable or otherwise unpriced service is unknown, not free. */
export function parseDiscoveryPrice(price: string, priceType: string): number | null {
  if (priceType === "Negotiable" || priceType === "Depends on service") return null;
  const match = price.replaceAll(",", "").match(/[0-9]+(?:\.[0-9]+)?/);
  return match ? Number(match[0]) : null;
}

export function filterDiscoveryListings(
  listings: DiscoveryListing[],
  filters: DiscoveryFilters,
): DiscoveryListing[] {
  const query = filters.query.trim().toLowerCase();
  const skill = filters.skill.trim().toLowerCase();
  const maximumPrice = filters.maximumPrice.trim() ? Number(filters.maximumPrice) : null;
  const results = listings.filter((listing) => {
    const searchable = `${listing.name} ${listing.service} ${listing.category} ${listing.skills.join(" ")}`.toLowerCase();
    return (
      (filters.category === "All services" || listing.category === filters.category) &&
      (!query || searchable.includes(query)) &&
      (maximumPrice === null || (listing.price !== null && listing.price <= maximumPrice)) &&
      (filters.availability === "all" ||
        (filters.availability === "available" ? listing.available : !listing.available)) &&
      listing.experience >= Number(filters.minimumExperience || 0) &&
      (!skill || listing.skills.some((item) => item.toLowerCase().includes(skill)))
    );
  });

  if (filters.sort === "price-low") {
    results.sort((a, b) => {
      if (a.price === null) return b.price === null ? 0 : 1;
      if (b.price === null) return -1;
      return a.price - b.price;
    });
  } else if (filters.sort === "experience") {
    results.sort((a, b) => b.experience - a.experience);
  }
  return results;
}
