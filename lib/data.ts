// Single source of truth for sub-counties, locations, property counts, the
// booking split and the sample listings, so every page reads the same numbers.
//
// TO EDIT: change a location's `count`, `types`, `image` or `knownFor` below.
// Sub-county totals, the 45 total and the sample listings all follow from it.

export const SUB_COUNTIES = ["Saku", "North Horr", "Laisamis", "Moyale"] as const;
export type SubCounty = (typeof SUB_COUNTIES)[number];

export type PropertyType = "lodge" | "guesthouse" | "banda" | "homestay";

export const TYPE_LABEL: Record<PropertyType, string> = {
  lodge: "Lodge", guesthouse: "Guesthouse", banda: "Banda", homestay: "Homestay",
};
// Plural labels for the filter chips inside each location.
export const TYPE_FILTERS: { value: PropertyType | "family"; name: string }[] = [
  { value: "lodge", name: "Lodges" },
  { value: "guesthouse", name: "Guesthouses" },
  { value: "banda", name: "Bandas" },
  { value: "homestay", name: "Homestays" },
  { value: "family", name: "Family" },
];

export const SUB_COUNTY_META: Record<SubCounty, { slug: string; icon: string; blurb: string; image: string }> = {
  Saku: { slug: "saku", icon: "#i-mountain", blurb: "Marsabit town and the mountain forest", image: "/images/maasai-horn.jpg" },
  "North Horr": { slug: "north-horr", icon: "#i-dune", blurb: "Dunes and the Chalbi Desert", image: "/images/safari-sunset.jpg" },
  Laisamis: { slug: "laisamis", icon: "#i-palm", blurb: "Gateway to the south, and Lake Turkana", image: "/images/salt-pan-group.jpg" },
  Moyale: { slug: "moyale", icon: "#i-camel", blurb: "On the Ethiopian border", image: "/images/safari-roof.jpg" },
};
export const subCountyFromSlug = (slug: string) => SUB_COUNTIES.find((s) => SUB_COUNTY_META[s].slug === slug);

export type Location = {
  slug: string;
  name: string;
  subCounty: SubCounty;
  region?: string; // shown as a badge
  count: number; // PLACEHOLDER counts: replace with the real number of properties
  types: PropertyType[]; // which property types exist here (bandas: Sibiloi + Marsabit National Park only)
  image: string; // PLACEHOLDER photo
  knownFor: string; // "" shows a "to be added" note
};

export const LOCATIONS: Location[] = [
  // Saku
  { slug: "saku-town", name: "Saku town", subCounty: "Saku", count: 10, types: ["lodge", "guesthouse", "homestay"], image: "/images/coffee-sheep.jpg", knownFor: "The county's main town, on the slopes of Mount Marsabit" },
  { slug: "marsabit-national-park", name: "Marsabit National Park", subCounty: "Saku", count: 5, types: ["banda", "lodge"], image: "/images/safari-jeep.jpg", knownFor: "Forested mountain, crater lakes and big elephants" },
  { slug: "karare", name: "Karare", subCounty: "Saku", count: 3, types: ["guesthouse", "homestay"], image: "/images/goat-selfie.jpg", knownFor: "" },
  // North Horr
  { slug: "maikona", name: "Maikona", subCounty: "North Horr", count: 1, types: ["guesthouse", "homestay"], image: "/images/dune-sitting.jpg", knownFor: "A Gabra community town in the Chalbi Desert" },
  { slug: "kalacha", name: "Kalacha", subCounty: "North Horr", count: 2, types: ["lodge", "guesthouse", "homestay"], image: "/images/salt-pan-group.jpg", knownFor: "An oasis on the edge of the Chalbi Desert, and the home of the maternal waiting shelters" },
  { slug: "el-gade", name: "El-Gade", subCounty: "North Horr", count: 1, types: ["homestay"], image: "/images/quad-bike.jpg", knownFor: "" },
  { slug: "north-horr", name: "North Horr", subCounty: "North Horr", count: 2, types: ["lodge", "guesthouse"], image: "/images/camel-ride.jpg", knownFor: "The sub-county town, on the edge of the Chalbi Desert" },
  { slug: "sibiloi", name: "Sibiloi", subCounty: "North Horr", count: 2, types: ["banda", "lodge"], image: "/images/lake-sunset.jpg", knownFor: "Sibiloi National Park, a UNESCO World Heritage site on Lake Turkana known for its fossils" },
  { slug: "illeret", name: "Illeret", subCounty: "North Horr", count: 1, types: ["homestay", "guesthouse"], image: "/images/fisherman.jpg", knownFor: "Lake Turkana's far north-eastern shore, near the Ethiopian border" },
  // Laisamis
  { slug: "laisamis", name: "Laisamis", subCounty: "Laisamis", count: 1, types: ["guesthouse", "lodge"], image: "/images/maasai-circle.jpg", knownFor: "A Rendille town on the road from Isiolo to Marsabit" },
  { slug: "loqoloqo", name: "Loqoloqo", subCounty: "Laisamis", count: 0, types: ["guesthouse"], image: "/images/safari-truck-dust.jpg", knownFor: "" },
  { slug: "kargi", name: "Kargi", subCounty: "Laisamis", count: 1, types: ["homestay"], image: "/images/maasai-horn.jpg", knownFor: "" },
  { slug: "korr", name: "Korr", subCounty: "Laisamis", count: 1, types: ["homestay", "guesthouse"], image: "/images/goat-selfie.jpg", knownFor: "" },
  { slug: "ngurunit", name: "Ngurunit", subCounty: "Laisamis", count: 1, types: ["homestay"], image: "/images/safari-lounge.jpg", knownFor: "" },
  { slug: "south-horr", name: "South Horr", subCounty: "Laisamis", count: 1, types: ["lodge", "guesthouse"], image: "/images/safari-sunset.jpg", knownFor: "" },
  { slug: "mount-kulal", name: "Mount Kulal", subCounty: "Laisamis", count: 0, types: ["lodge"], image: "/images/desert-heart.jpg", knownFor: "A volcanic mountain rising above the desert near Lake Turkana" },
  { slug: "loiyangalani", name: "Loiyangalani", subCounty: "Laisamis", region: "Lake Turkana Region", count: 2, types: ["lodge", "guesthouse", "homestay"], image: "/images/wooden-boat.jpg", knownFor: "A town on the eastern shore of Lake Turkana, the Jade Sea" },
  // Moyale
  { slug: "bubisa", name: "Bubisa", subCounty: "Moyale", count: 1, types: ["guesthouse"], image: "/images/food-cooking.jpg", knownFor: "" },
  { slug: "turbi", name: "Turbi", subCounty: "Moyale", count: 2, types: ["guesthouse"], image: "/images/safari-mud.jpg", knownFor: "" },
  { slug: "sololo", name: "Sololo", subCounty: "Moyale", count: 3, types: ["guesthouse", "homestay"], image: "/images/food-pot.jpg", knownFor: "" },
  { slug: "moyale-town", name: "Moyale Town", subCounty: "Moyale", count: 5, types: ["lodge", "guesthouse", "homestay"], image: "/images/lake-children.jpg", knownFor: "A border town shared with Ethiopia" },
];

export const locationsOf = (sub: SubCounty) => LOCATIONS.filter((l) => l.subCounty === sub);
export const getLocation = (slug: string | null | undefined) => LOCATIONS.find((l) => l.slug === slug);

export const SUB_COUNTY_COUNTS = Object.fromEntries(
  SUB_COUNTIES.map((s) => [s, locationsOf(s).reduce((n, l) => n + l.count, 0)])
) as Record<SubCounty, number>; // Saku 18, North Horr 9, Laisamis 7, Moyale 11

export const TOTAL_PROPERTIES = LOCATIONS.reduce((sum, l) => sum + l.count, 0); // 45

// How each booking is shared (from the Chalbi project report).
export const BOOKING_SPLIT = { host: 0.9, chalbi: 0.05, shelters: 0.05 } as const;

// Share of each booking that goes to maternal health (5%).
export const IMPACT_SHARE = BOOKING_SPLIT.shelters;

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
  location: string; // location slug
  locationName: string;
  kind: PropertyType;
  type: string; // display label, e.g. "Lodge"
  family: boolean;
  price: number;
  priceCategory: "under4000" | "mid" | "over8000";
  rating: number;
  beds: number;
  baths: number;
  reviews: number;
  maxGuests: number;
  images: string[];
  description: string;
  amenities: string[];
  host: Host;
};

const PHOTO_POOL = [
  "safari-mud", "safari-jeep", "safari-camp-tents", "safari-sunset", "food-pot", "safari-tent-red", "safari-dining",
  "safari-lounge", "food-cooking", "safari-camp-chairs", "wooden-boat", "safari-roof", "coffee-sheep", "dune-sitting",
  "camel-ride", "salt-pan-group", "quad-bike", "maasai-circle", "goat-selfie", "lake-children", "fisherman",
  "lake-sunset", "maasai-horn", "desert-heart", "safari-truck-dust",
].map((n) => `/images/${n}.jpg`);

const PRICES = [4500, 6200, 3800, 9400, 5100, 7100, 3500, 4200, 8600, 5400, 6900];

const TYPE_AMENITIES: Record<PropertyType, string[]> = {
  lodge: ["Restaurant on site", "Hot water", "Secure parking", "Wi-Fi"],
  guesthouse: ["Breakfast included", "Hot water", "Secure parking", "Wi-Fi"],
  banda: ["Mosquito nets", "Shared bathroom", "Campfire area", "Parking"],
  homestay: ["Home-cooked meals", "Hot water", "Meet the family", "Parking"],
};

// Placeholder listings: one per property counted in LOCATIONS, so every count on
// the site matches what you can actually click through to.
let nextId = 1;
export const PROPERTIES: Property[] = LOCATIONS.flatMap((loc) =>
  Array.from({ length: loc.count }, (_, i) => {
    const id = nextId++;
    const kind = loc.types[i % loc.types.length];
    const price = PRICES[id % PRICES.length];
    const beds = (id % 3) + 1;
    const rotate = [1, 2, 3, 4].map((k) => PHOTO_POOL[(id * 3 + k * 5) % PHOTO_POOL.length]);
    return {
      id,
      name: `Property Name ${id}`,
      subCounty: loc.subCounty,
      location: loc.slug,
      locationName: loc.name,
      kind,
      type: TYPE_LABEL[kind],
      family: kind !== "banda" && id % 3 === 0,
      price,
      priceCategory: price < 4000 ? "under4000" : price > 8000 ? "over8000" : "mid",
      rating: Math.round((4.5 + ((id * 7) % 50) / 100) * 100) / 100,
      beds,
      baths: beds > 2 ? 2 : 1,
      reviews: 20 + ((id * 13) % 130),
      maxGuests: beds * 2,
      images: [loc.image, ...rotate.filter((x) => x !== loc.image)].slice(0, 5),
      description: `A ${TYPE_LABEL[kind].toLowerCase()} in ${loc.name}, ${loc.subCounty}. [Property description goes here: the setting, the rooms, and what makes a stay special.]`,
      amenities: [...TYPE_AMENITIES[kind], "Bed linen and towels", "Local guide on request"],
      host: {
        name: `Host Name ${id}`,
        since: id % 2 ? "2024" : "2023",
        responseTime: "Usually replies within a few hours",
        languages: ["English", "Kiswahili"],
        verified: true,
      },
    } satisfies Property;
  })
);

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

export const AMENITY_OPTIONS = [
  "Wi-Fi", "Hot water", "Parking", "Restaurant or meals", "Breakfast included", "Mosquito nets",
  "Solar or backup power", "Fans or air conditioning", "Bed linen and towels", "Guided tours",
  "Campfire area", "Transport pickup",
] as const;
