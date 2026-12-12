// Single source of truth for sub-counties, locations, the booking split and the
// listings, so every page reads the same numbers.
//
// The real properties live in lib/listings.ts. Location counts, sub-county totals
// and the overall total are COUNTED from them, so they can never drift apart.
// TO EDIT a location: change its `types`, `image` or `knownFor` below.

import { SEEDS } from "./listings";

export const SUB_COUNTIES = ["Saku", "North Horr", "Laisamis", "Moyale"] as const;
export type SubCounty = (typeof SUB_COUNTIES)[number];

export type PropertyType = "hotel" | "lodge" | "guesthouse" | "banda" | "homestay";

export const TYPE_LABEL: Record<PropertyType, string> = {
  hotel: "Hotel", lodge: "Lodge", guesthouse: "Guesthouse", banda: "Banda", homestay: "Homestay",
};
// Plural labels for the filter chips inside each location.
export const TYPE_FILTERS: { value: PropertyType | "family"; name: string }[] = [
  { value: "hotel", name: "Hotels" },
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
  count: number; // counted from the real listings, never typed by hand
  types: PropertyType[]; // property types offered here, used by the "List your property" form (bandas: Sibiloi + Marsabit National Park only)
  image: string; // PLACEHOLDER photo
  knownFor: string; // "" shows a "to be added" note
};

type LocationBase = Omit<Location, "count">;

const LOCATION_BASE: LocationBase[] = [
  // Saku
  { slug: "saku-town", name: "Saku town", subCounty: "Saku", types: ["hotel", "lodge", "guesthouse", "homestay"], image: "/images/coffee-sheep.jpg", knownFor: "The county's main town, on the slopes of Mount Marsabit" },
  { slug: "marsabit-national-park", name: "Marsabit National Park", subCounty: "Saku", types: ["banda", "lodge"], image: "/images/safari-jeep.jpg", knownFor: "Forested mountain, crater lakes and big elephants" },
  { slug: "karare", name: "Karare", subCounty: "Saku", types: ["lodge", "hotel", "guesthouse", "homestay"], image: "/images/goat-selfie.jpg", knownFor: "Gateway to Marsabit National Park, with Bongole crater and the forest" },
  // North Horr
  { slug: "maikona", name: "Maikona", subCounty: "North Horr", types: ["guesthouse", "homestay"], image: "/images/dune-sitting.jpg", knownFor: "A Gabra community town in the Chalbi Desert" },
  { slug: "kalacha", name: "Kalacha", subCounty: "North Horr", types: ["lodge", "guesthouse", "homestay"], image: "/images/salt-pan-group.jpg", knownFor: "An oasis on the edge of the Chalbi Desert, and the home of the maternal waiting shelters" },
  { slug: "el-gade", name: "El-Gade", subCounty: "North Horr", types: ["lodge", "homestay"], image: "/images/quad-bike.jpg", knownFor: "Close to the Chalbi Desert, the sacred village of Yaa Algana and the singing wells" },
  { slug: "north-horr", name: "North Horr", subCounty: "North Horr", types: ["lodge", "guesthouse"], image: "/images/camel-ride.jpg", knownFor: "The sub-county town: the Chalbi Desert, North Horr dune and Gabra culture" },
  { slug: "sibiloi", name: "Sibiloi", subCounty: "North Horr", types: ["banda", "lodge"], image: "/images/lake-sunset.jpg", knownFor: "Sibiloi National Park, a UNESCO World Heritage site on Lake Turkana known for its fossils" },
  { slug: "illeret", name: "Illeret", subCounty: "North Horr", types: ["homestay", "guesthouse"], image: "/images/fisherman.jpg", knownFor: "Lake Turkana's far north-eastern shore, near the Ethiopian border" },
  // Laisamis
  { slug: "laisamis", name: "Laisamis", subCounty: "Laisamis", types: ["guesthouse", "lodge"], image: "/images/maasai-circle.jpg", knownFor: "A Rendille town on the road from Isiolo to Marsabit" },
  { slug: "loqoloqo", name: "Loqoloqo", subCounty: "Laisamis", types: ["guesthouse"], image: "/images/safari-truck-dust.jpg", knownFor: "" },
  { slug: "kargi", name: "Kargi", subCounty: "Laisamis", types: ["homestay"], image: "/images/maasai-horn.jpg", knownFor: "" },
  { slug: "korr", name: "Korr", subCounty: "Laisamis", types: ["homestay", "guesthouse"], image: "/images/goat-selfie.jpg", knownFor: "" },
  { slug: "ngurunit", name: "Ngurunit", subCounty: "Laisamis", types: ["lodge", "guesthouse", "homestay"], image: "/images/safari-lounge.jpg", knownFor: "Hiking, rock pools and camel rides in the hills" },
  { slug: "south-horr", name: "South Horr", subCounty: "Laisamis", types: ["lodge", "guesthouse"], image: "/images/safari-sunset.jpg", knownFor: "" },
  { slug: "mount-kulal", name: "Mount Kulal", subCounty: "Laisamis", types: ["lodge"], image: "/images/desert-heart.jpg", knownFor: "A volcanic mountain rising above the desert near Lake Turkana" },
  { slug: "loiyangalani", name: "Loiyangalani", subCounty: "Laisamis", region: "Lake Turkana Region", types: ["hotel", "lodge", "guesthouse", "homestay"], image: "/images/wooden-boat.jpg", knownFor: "On the shore of Lake Turkana, the Jade Sea: boat rides, the El Molo cultural village and rock art" },
  // Moyale
  { slug: "bubisa", name: "Bubisa", subCounty: "Moyale", types: ["guesthouse"], image: "/images/food-cooking.jpg", knownFor: "" },
  { slug: "turbi", name: "Turbi", subCounty: "Moyale", types: ["guesthouse"], image: "/images/safari-mud.jpg", knownFor: "" },
  { slug: "sololo", name: "Sololo", subCounty: "Moyale", types: ["guesthouse", "homestay"], image: "/images/food-pot.jpg", knownFor: "" },
  { slug: "moyale-town", name: "Moyale Town", subCounty: "Moyale", types: ["hotel", "lodge", "guesthouse", "homestay"], image: "/images/lake-children.jpg", knownFor: "A border town shared with Ethiopia" },
];

export type Rate = { label: string; price: number };
export type Conference = { capacity: number; facilities: string[]; rate?: string; note?: string };

// Twenty percent of every booking supports maternal health in Marsabit (shelters in Kalacha and
// obstetric fistula surgeries). The split of the remaining 80% between the host and Chalbi has not
// been confirmed yet, so it is deliberately not shown anywhere.
export const BOOKING_SPLIT = { shelters: 0.2, rest: 0.8 } as const;

// Share of each booking that goes to maternal health (20%).
export const IMPACT_SHARE = BOOKING_SPLIT.shelters;

export type Host = {
  name: string; // the business name: no personal names were collected
};

export type Property = {
  id: number;
  name: string;
  subCounty: SubCounty;
  location: string; // location slug
  locationName: string;
  address: string;
  kind: PropertyType;
  type: string; // label as the host described it, e.g. "Eco-lodge"
  family: boolean;
  price: number; // headline "from" price per night
  priceCategory: "under4000" | "mid" | "over8000";
  rates: Rate[];
  defaultRate: number; // index into rates that matches `price`
  rateNote?: string;
  groupRates?: string;
  beds?: number;
  rooms: number;
  roomTypes: string[];
  maxGuests: number;
  images: string[];
  photosArePlaceholder: boolean;
  description: string;
  amenities: string[];
  conference?: Conference;
  attractions: string[];
  host: Host;
};

const PHOTO_POOL = [
  "safari-mud", "safari-jeep", "safari-camp-tents", "safari-sunset", "food-pot", "safari-tent-red", "safari-dining",
  "safari-lounge", "food-cooking", "safari-camp-chairs", "wooden-boat", "safari-roof", "coffee-sheep", "dune-sitting",
  "camel-ride", "salt-pan-group", "quad-bike", "maasai-circle", "goat-selfie", "lake-children", "fisherman",
  "lake-sunset", "maasai-horn", "desert-heart", "safari-truck-dust",
].map((n) => `/images/${n}.jpg`);

const baseOf = (slug: string) => {
  const loc = LOCATION_BASE.find((l) => l.slug === slug);
  if (!loc) throw new Error(`lib/listings.ts: unknown location "${slug}"`);
  return loc;
};

// The real listings (lib/listings.ts). Photos are sample photos until each host's own arrive.
export const PROPERTIES: Property[] = SEEDS.map((s, i) => {
  const id = i + 1;
  const loc = baseOf(s.location);
  const rotate = [1, 2, 3, 4].map((k) => PHOTO_POOL[(id * 3 + k * 5) % PHOTO_POOL.length]);
  const defaultRate = Math.max(0, s.rates.findIndex((r) => r.price === s.price));
  return {
    id,
    name: s.name,
    subCounty: loc.subCounty,
    location: loc.slug,
    locationName: loc.name,
    address: s.address,
    kind: s.kind,
    type: s.type,
    family: s.family,
    price: s.price,
    priceCategory: s.price < 4000 ? "under4000" : s.price > 8000 ? "over8000" : "mid",
    rates: s.rates,
    defaultRate,
    rateNote: s.rateNote,
    groupRates: s.groupRates,
    beds: s.beds,
    rooms: s.rooms,
    roomTypes: s.roomTypes,
    maxGuests: s.maxGuests,
    images: [loc.image, ...rotate.filter((x) => x !== loc.image)].slice(0, 5),
    photosArePlaceholder: true,
    description: s.description,
    amenities: s.amenities,
    conference: s.conference,
    attractions: s.attractions,
    host: { name: s.name },
  } satisfies Property;
});

export const LOCATIONS: Location[] = LOCATION_BASE.map((l) => ({
  ...l,
  count: PROPERTIES.filter((p) => p.location === l.slug).length,
}));

export const locationsOf = (sub: SubCounty) => LOCATIONS.filter((l) => l.subCounty === sub);
export const getLocation = (slug: string | null | undefined) => LOCATIONS.find((l) => l.slug === slug);

export const SUB_COUNTY_COUNTS = Object.fromEntries(
  SUB_COUNTIES.map((s) => [s, PROPERTIES.filter((p) => p.subCounty === s).length])
) as Record<SubCounty, number>;

export const TOTAL_PROPERTIES = PROPERTIES.length;

// Which rate a booking link points at (?room=2). Falls back to the property's headline rate.
export function getRate(p: Property, roomParam: string | null | undefined) {
  const i = roomParam === null || roomParam === undefined || roomParam === "" ? NaN : Number(roomParam);
  return p.rates[Number.isInteger(i) && i >= 0 && i < p.rates.length ? i : p.defaultRate];
}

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
