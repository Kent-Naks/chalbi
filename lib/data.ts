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

export type Host = {
  name: string;
  since: string;
  responseTime: string;
  languages: string[];
  verified: boolean;
};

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
  type: string; // display label, e.g. "Lodge"
  description: string;
  amenities: string[];
  maxGuests: number;
  host: Host;
};

// Placeholder listings until real property data is loaded.
type BaseProperty = Omit<Property, "type" | "description" | "amenities" | "maxGuests" | "host">;

const BASE_PROPERTIES: BaseProperty[] = [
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

// Five photos per property for the detail-page gallery.
const GALLERY: Record<number, string[]> = {
  1: ["/images/safari-mud.jpg", "/images/safari-jeep.jpg", "/images/safari-camp-tents.jpg", "/images/safari-sunset.jpg", "/images/food-pot.jpg"],
  2: ["/images/safari-tent-red.jpg", "/images/safari-dining.jpg", "/images/food-pot.jpg", "/images/safari-lounge.jpg", "/images/maasai-circle.jpg"],
  3: ["/images/safari-truck-dust.jpg", "/images/safari-lounge.jpg", "/images/food-cooking.jpg", "/images/safari-camp-chairs.jpg", "/images/desert-heart.jpg"],
  4: ["/images/safari-camp-chairs.jpg", "/images/wooden-boat.jpg", "/images/safari-roof.jpg", "/images/dune-sitting.jpg", "/images/safari-sunset.jpg"],
  5: ["/images/coffee-sheep.jpg", "/images/safari-lounge.jpg", "/images/food-cooking.jpg", "/images/goat-selfie.jpg", "/images/maasai-horn.jpg"],
  6: ["/images/dune-sitting.jpg", "/images/camel-ride.jpg", "/images/safari-sunset.jpg", "/images/quad-bike.jpg", "/images/safari-camp-tents.jpg"],
  7: ["/images/salt-pan-group.jpg", "/images/quad-bike.jpg", "/images/safari-camp-tents.jpg", "/images/desert-heart.jpg", "/images/food-pot.jpg"],
  8: ["/images/maasai-circle.jpg", "/images/goat-selfie.jpg", "/images/food-pot.jpg", "/images/coffee-sheep.jpg", "/images/safari-dining.jpg"],
  9: ["/images/safari-dining.jpg", "/images/safari-lounge.jpg", "/images/safari-jeep.jpg", "/images/safari-tent-red.jpg", "/images/safari-roof.jpg"],
  10: ["/images/lake-children.jpg", "/images/fisherman.jpg", "/images/lake-sunset.jpg", "/images/wooden-boat.jpg", "/images/food-cooking.jpg"],
  11: ["/images/wooden-boat.jpg", "/images/lake-sunset.jpg", "/images/safari-tent-red.jpg", "/images/fisherman.jpg", "/images/safari-lounge.jpg"],
};

const TYPE_LABEL: Record<string, string> = {
  lodge: "Lodge", guesthouse: "Guesthouse", banda: "Banda", homestay: "Homestay", desert: "Desert stay",
};
const TYPE_AMENITIES: Record<string, string[]> = {
  lodge: ["Restaurant on site", "Hot water", "Secure parking", "Wi-Fi"],
  guesthouse: ["Breakfast included", "Hot water", "Secure parking", "Wi-Fi"],
  banda: ["Mosquito nets", "Shared bathroom", "Campfire area", "Parking"],
  homestay: ["Home-cooked meals", "Hot water", "Meet the family", "Parking"],
  desert: ["Guided dune walks", "Star-gazing", "Mosquito nets", "Parking"],
};

// Placeholder host and description data until real listings are loaded.
export const PROPERTIES: Property[] = BASE_PROPERTIES.map((p) => {
  const kind = p.types.find((t) => TYPE_LABEL[t]) ?? "lodge";
  const label = TYPE_LABEL[kind];
  return {
    ...p,
    images: GALLERY[p.id] ?? p.images,
    type: label,
    maxGuests: p.beds * 2,
    description: `A ${label.toLowerCase()} in ${p.subCounty}, Marsabit County. [Property description goes here: the setting, the rooms, and what makes a stay special.]`,
    amenities: [...TYPE_AMENITIES[kind], "Bed linen and towels", "Local guide on request"],
    host: {
      name: `Host Name ${p.id}`,
      since: p.id % 2 ? "2024" : "2023",
      responseTime: "Usually replies within a few hours",
      languages: ["English", "Kiswahili"],
      verified: true,
    },
  };
});

export function getProperty(id: number) {
  return PROPERTIES.find((p) => p.id === id);
}

// Whole nights between two ISO dates (YYYY-MM-DD). 0 if missing or reversed.
export function nightsBetween(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) return 0;
  const toUtc = (s: string) => {
    const [y, m, d] = s.split("-").map(Number);
    return Date.UTC(y, m - 1, d);
  };
  const n = Math.round((toUtc(checkOut) - toUtc(checkIn)) / 86400000);
  return n > 0 ? n : 0;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// "11 Dec 2026"
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return y && m && d ? `${d} ${MONTHS[m - 1]} ${y}` : "";
}

// "11 – 14 Dec 2026", "30 Dec 2026 – 2 Jan 2027"
export function formatRange(checkIn: string, checkOut: string) {
  const [y1, m1, d1] = checkIn.split("-").map(Number);
  const [y2, m2, d2] = checkOut.split("-").map(Number);
  if (!y1 || !y2) return "";
  if (y1 === y2 && m1 === m2) return `${d1} – ${d2} ${MONTHS[m2 - 1]} ${y2}`;
  if (y1 === y2) return `${d1} ${MONTHS[m1 - 1]} – ${d2} ${MONTHS[m2 - 1]} ${y2}`;
  return `${formatDate(checkIn)} – ${formatDate(checkOut)}`;
}

export function priceBreakdown(pricePerNight: number, nights: number) {
  const total = pricePerNight * nights;
  const impact = Math.round(total * IMPACT_SHARE);
  return { nights, subtotal: total, total, impact };
}

export const kes = (n: number) => `KES ${n.toLocaleString("en-KE")}`;

// Host application: photo categories, property types and amenities.
export const PHOTO_CATEGORIES = [
  "Exterior",
  "Bedroom",
  "Bathroom",
  "Living area",
  "Dining & kitchen",
  "Views & surroundings",
  "Facilities",
  "Other",
] as const;
export type PhotoCategory = (typeof PHOTO_CATEGORIES)[number];

// Every listing must show these, so guests know exactly what they are booking.
export const REQUIRED_PHOTO_CATEGORIES: PhotoCategory[] = ["Exterior", "Bedroom"];

export const PROPERTY_TYPE_OPTIONS = ["Lodge", "Guesthouse", "Banda", "Homestay", "Desert stay"] as const;

export const AMENITY_OPTIONS = [
  "Wi-Fi", "Hot water", "Parking", "Restaurant or meals", "Breakfast included", "Mosquito nets",
  "Solar or backup power", "Fans or air conditioning", "Bed linen and towels", "Guided tours",
  "Campfire area", "Transport pickup",
] as const;
