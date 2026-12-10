import type { SubCounty } from "./data";

export type Guide = {
  slug: string;
  title: string;
  tagline: string;
  cardBlurb: string;
  hero: string;
  photos: string[];
  intro: string[];
  highlights: string[];
  // Which stays to show. `locations` = stays in those places; `sub` = a whole sub-county;
  // neither = stays whose hosts list a cultural experience nearby.
  sub: SubCounty | null;
  locations?: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "lake-turkana",
    title: "Lake Turkana",
    tagline: "The Jade Sea",
    cardBlurb: "Explore the Jade Sea",
    hero: "/images/lake-sunset.jpg",
    photos: ["/images/lake-children.jpg", "/images/fisherman.jpg", "/images/wooden-boat.jpg"],
    intro: [
      "Lake Turkana, nicknamed the Jade Sea for its blue-green water, is the world's largest permanent desert lake. Its eastern shore lies in Marsabit County.",
      "Life here follows the water: fishing at dawn, boats on the lake, and long sunsets over the shore.",
    ],
    highlights: ["Sunsets over the lake", "Fishing communities on the shore", "Boat trips on the water"],
    sub: null,
    locations: ["loiyangalani", "sibiloi", "illeret"],
  },
  {
    slug: "marsabit-culture",
    title: "Marsabit Culture",
    tagline: "Communities, crafts and welcome",
    cardBlurb: "Meet the people of Marsabit",
    hero: "/images/maasai-circle.jpg",
    photos: ["/images/maasai-horn.jpg", "/images/goat-selfie.jpg", "/images/coffee-sheep.jpg"],
    intro: [
      "Marsabit County is home to many communities, including the Borana, Gabra and Rendille, each with its own languages, dress, music and traditions.",
      "Staying with local hosts is the best way to meet people, share meals and learn how life in northern Kenya works.",
    ],
    highlights: ["Home-cooked meals with host families", "Community visits led by local guides", "Traditional music, dress and crafts"],
    sub: null,
  },
  {
    slug: "chalbi-dunes",
    title: "Chalbi Dunes",
    tagline: "Salt flats and shifting sand",
    cardBlurb: "Wander the Chalbi Desert",
    hero: "/images/dune-sitting.jpg",
    photos: ["/images/camel-ride.jpg", "/images/salt-pan-group.jpg", "/images/quad-bike.jpg"],
    intro: [
      "The Chalbi Desert is one of Kenya's hottest and driest places, a landscape of salt flats and dunes in the north of Marsabit County.",
      "Kalacha, an oasis town on the desert's edge, is also where Chalbi's maternal waiting shelters stand. Stays here support them directly.",
    ],
    highlights: ["Dune walks and star-gazing", "Camel rides", "Salt pans and wide desert horizons"],
    sub: "North Horr",
  },
];

export const getGuide = (slug: string) => GUIDES.find((g) => g.slug === slug);
