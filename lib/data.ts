// Single source of truth for counts, the booking split and sample listings,
// so every page reads the same numbers.
export const SUB_COUNTY_COUNTS = {
  Saku: 18,
  "North Horr": 9,
  Laisamis: 7,
  Moyale: 11,
} as const;

export type SubCounty = keyof typeof SUB_COUNTY_COUNTS;
export const SUB_COUNTIES = Object.keys(SUB_COUNTY_COUNTS) as SubCounty[];

export const TOTAL_PROPERTIES = Object.values(SUB_COUNTY_COUNTS).reduce(
  (sum, n) => sum + n,
  0
); // 45

// How each booking is shared (from the Chalbi project report).
export const BOOKING_SPLIT = { host: 0.9, chalbi: 0.05, shelters: 0.05 } as const;

// Share of each booking that goes to maternal health (5%).
export const IMPACT_SHARE = BOOKING_SPLIT.shelters;

export type PropertyType =
  | "trending" | "lodge" | "guesthouse" | "banda" | "homestay" | "desert" | "family";

export type Category = {
  name: string;
  icon: string;
  kind: "all" | "type" | "sub";
  value?: string;
};

// Category strip in the header. "type" pills filter by property type,
// "sub" pills filter by sub-county.
export const CATEGORIES: Category[] = [
  { name: "All", icon: "#i-house", kind: "all" },
  { name: "Trending", icon: "#i-flame", kind: "type", value: "trending" },
  { name: "Lodges", icon: "#i-bed", kind: "type", value: "lodge" },
  { name: "Guesthouses", icon: "#i-building", kind: "type", value: "guesthouse" },
  { name: "Bandas", icon: "#i-cabin", kind: "type", value: "banda" },
  { name: "Homestays", icon: "#i-house", kind: "type", value: "homestay" },
  { name: "Desert stays", icon: "#i-sun", kind: "type", value: "desert" },
  { name: "Family", icon: "#i-users", kind: "type", value: "family" },
  { name: "Saku", icon: "#i-mountain", kind: "sub", value: "Saku" },
  { name: "North Horr", icon: "#i-dune", kind: "sub", value: "North Horr" },
  { name: "Laisamis", icon: "#i-palm", kind: "sub", value: "Laisamis" },
  { name: "Moyale", icon: "#i-camel", kind: "sub", value: "Moyale" },
];

export function categoryHref(c: Category) {
  if (c.kind === "all") return "/list";
  if (c.kind === "sub") return `/list?sub=${encodeURIComponent(c.value!)}`;
  return `/list?type=${c.value}`;
}

export type Property = {
  id: number;
  name: string;
  subCounty: SubCounty;
  price: number;
  priceCategory: "under4000" | "mid" | "over8000";
  rating: number;
  beds: number;
  baths: number;
  reviews: number;
  types: PropertyType[];
  images: string[];
};

// Placeholder listings until real property data is loaded.
export const PROPERTIES: Property[] = [
  { id: 1, name: "Property Name 1", subCounty: "Saku", price: 4500, priceCategory: "mid", rating: 4.92, beds: 2, baths: 1, reviews: 124, types: ["lodge", "trending"], images: ["/images/safari-mud.jpg", "/images/safari-jeep.jpg", "/images/safari-camp-tents.jpg"] },
  { id: 2, name: "Property Name 2", subCounty: "Saku", price: 6200, priceCategory: "mid", rating: 4.85, beds: 3, baths: 2, reviews: 88, types: ["guesthouse", "family"], images: ["/images/safari-tent-red.jpg", "/images/safari-dining.jpg", "/images/food-pot.jpg"] },
  { id: 3, name: "Property Name 3", subCounty: "Saku", price: 3800, priceCategory: "under4000", rating: 4.78, beds: 1, baths: 1, reviews: 61, types: ["banda"], images: ["/images/safari-truck-dust.jpg", "/images/safari-lounge.jpg", "/images/food-cooking.jpg"] },
  { id: 4, name: "Property Name 4", subCounty: "Saku", price: 9400, priceCategory: "over8000", rating: 4.95, beds: 2, baths: 2, reviews: 142, types: ["desert", "lodge", "trending"], images: ["/images/safari-camp-chairs.jpg", "/images/wooden-boat.jpg", "/images/safari-roof.jpg"] },
  { id: 5, name: "Property Name 5", subCounty: "Saku", price: 5100, priceCategory: "mid", rating: 4.62, beds: 2, baths: 1, reviews: 47, types: ["homestay"], images: ["/images/coffee-sheep.jpg", "/images/safari-lounge.jpg", "/images/food-cooking.jpg"] },
  { id: 6, name: "Property Name 6", subCounty: "North Horr", price: 7100, priceCategory: "mid", rating: 4.81, beds: 2, baths: 1, reviews: 39, types: ["desert"], images: ["/images/dune-sitting.jpg", "/images/camel-ride.jpg", "/images/safari-sunset.jpg"] },
  { id: 7, name: "Property Name 7", subCounty: "North Horr", price: 3500, priceCategory: "under4000", rating: 4.55, beds: 1, baths: 1, reviews: 22, types: ["banda", "desert"], images: ["/images/salt-pan-group.jpg", "/images/quad-bike.jpg", "/images/safari-camp-tents.jpg"] },
  { id: 8, name: "Property Name 8", subCounty: "Laisamis", price: 4200, priceCategory: "mid", rating: 4.74, beds: 2, baths: 1, reviews: 31, types: ["homestay", "family"], images: ["/images/maasai-circle.jpg", "/images/goat-selfie.jpg", "/images/food-pot.jpg"] },
  { id: 9, name: "Property Name 9", subCounty: "Laisamis", price: 8600, priceCategory: "over8000", rating: 4.9, beds: 3, baths: 2, reviews: 76, types: ["lodge", "trending"], images: ["/images/safari-dining.jpg", "/images/safari-lounge.jpg", "/images/safari-jeep.jpg"] },
  { id: 10, name: "Property Name 10", subCounty: "Moyale", price: 5400, priceCategory: "mid", rating: 4.68, beds: 3, baths: 2, reviews: 54, types: ["guesthouse", "family"], images: ["/images/lake-children.jpg", "/images/fisherman.jpg", "/images/lake-sunset.jpg"] },
  { id: 11, name: "Property Name 11", subCounty: "Moyale", price: 6900, priceCategory: "mid", rating: 4.9, beds: 2, baths: 2, reviews: 93, types: ["lodge", "trending"], images: ["/images/wooden-boat.jpg", "/images/lake-sunset.jpg", "/images/safari-tent-red.jpg"] },
];
