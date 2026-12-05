/**
 * Tour packages the Wild Escape team is introducing at Kitulgala.
 * Prices come from the team's package posters ("From … per person").
 * Edit here — the Packages section renders straight from this file.
 */

export type PackageTab = "camping" | "glamping" | "wellness" | "groups";
export type Audience = "Local guests" | "International guests" | "Everyone" | "Groups";

export type TourPackage = {
  id: string;
  tab: PackageTab;
  name: string;
  audience: Audience;
  duration: string;
  price: string; // shown as "From …"
  priceNote: string;
  summary: string;
  highlights: string[];
  details: string[];
  image: string;
  illustrative?: boolean; // true when the photo is not taken at Makandawa
};

export const packageTabs: { id: PackageTab; label: string; blurb: string }[] = [
  { id: "camping", label: "Camping", blurb: "Tents, campfires and forest trails — stay close to nature." },
  { id: "glamping", label: "Glamping", blurb: "Comfortable forest stays with the wild just outside the door." },
  { id: "wellness", label: "Yoga & Meditation", blurb: "Slow mornings, mindful breathing and the sound of the forest." },
  { id: "groups", label: "Group Travel", blurb: "Custom plans for friends, families, schools and organisations." },
];

export const packages: TourPackage[] = [
  // ── Camping ──────────────────────────────────────────────────────────
  {
    id: "day-explorer",
    tab: "camping",
    name: "Day Explorer",
    audience: "Local guests",
    duration: "1 day",
    price: "LKR 2,500",
    priceNote: "per person",
    summary: "A full day in the forest — perfect for a first visit.",
    highlights: ["Nature walk", "Birdwatching & scenic views", "Local food experience"],
    details: [
      "Guided nature walk along the forest trails",
      "Birdwatching — look for Sri Lanka's endemic forest birds",
      "Scenic viewpoints over the Kelani valley",
      "Local Sri Lankan food experience",
    ],
    image: "/images/field/forest-stream.webp",
  },
  {
    id: "forest-camping",
    tab: "camping",
    name: "Forest Camping",
    audience: "Local guests",
    duration: "1 night",
    price: "LKR 4,000",
    priceNote: "per person",
    summary: "One night under canvas with a campfire and a forest breakfast.",
    highlights: ["1 night camping", "Hiking", "Campfire experience", "Breakfast"],
    details: [
      "Overnight tent camping at a designated campsite",
      "Guided hiking on forest trails",
      "Evening campfire experience",
      "Breakfast in the morning",
    ],
    image: "/images/gallery/camping-tent.webp",
    illustrative: true,
  },
  {
    id: "rainforest-discovery",
    tab: "camping",
    name: "Rainforest Discovery",
    audience: "International guests",
    duration: "1 day",
    price: "USD 80",
    priceNote: "per person",
    summary: "A guided day of wildlife, hiking and nature education.",
    highlights: ["Guided tour", "Wildlife & birdwatching", "Hiking & nature education", "Nature photography"],
    details: [
      "Guided rainforest tour with a nature guide",
      "Wildlife spotting and birdwatching",
      "Hiking and nature education on the trails",
      "Time for nature photography",
    ],
    image: "/images/field/forest-waterfall.webp",
  },
  {
    id: "adventure-culture",
    tab: "camping",
    name: "Adventure & Culture",
    audience: "International guests",
    duration: "2 days / 1 night",
    price: "USD 150",
    priceNote: "per person",
    summary: "Two days of hiking, rafting and Sri Lankan culture — camping or glamping.",
    highlights: ["Camping or glamping", "Hiking & rafting", "Sri Lankan cultural experience"],
    details: [
      "Choose a camping or glamping night",
      "Forest hiking",
      "White-water rafting on the Kelani River (with licensed operators)",
      "Sri Lankan cultural experience",
    ],
    image: "/media/stills/river-raft.webp",
  },

  // ── Glamping ─────────────────────────────────────────────────────────
  {
    id: "family-glamping",
    tab: "glamping",
    name: "Family Glamping",
    audience: "Local guests",
    duration: "1 night",
    price: "LKR 5,500",
    priceNote: "per person",
    summary: "A comfortable stay with nature activities for the whole family.",
    highlights: ["Glamping comfort stay", "Family & nature activities", "Meditation", "Local experience"],
    details: [
      "One night in a furnished glamping tent",
      "Family-friendly nature activities",
      "A guided meditation session",
      "Local Sri Lankan experience",
    ],
    image: "/images/packages/glamping-dome.webp",
    illustrative: true,
  },
  {
    id: "luxury-forest-escape",
    tab: "glamping",
    name: "Luxury Forest Escape",
    audience: "International guests",
    duration: "1 night",
    price: "USD 120",
    priceNote: "per person",
    summary: "Glamping, meditation and local cuisine with your own nature guide.",
    highlights: ["1 night glamping", "Meditation", "Local cuisine", "Nature guide"],
    details: [
      "One night of forest glamping",
      "Guided meditation in nature",
      "Local Sri Lankan cuisine",
      "Personal nature guide",
    ],
    image: "/images/packages/glamping-dinner.webp",
    illustrative: true,
  },

  // ── Yoga & Meditation ────────────────────────────────────────────────
  {
    id: "forest-yoga",
    tab: "wellness",
    name: "Forest Yoga Session",
    audience: "Everyone",
    duration: "Morning session",
    price: "On request",
    priceNote: "add to any stay",
    summary: "Guided outdoor yoga surrounded by the sounds of the rainforest.",
    highlights: ["Guided outdoor yoga", "Gentle stretching & breathing", "All levels welcome"],
    details: [
      "Guided yoga session outdoors on the camp grounds",
      "Gentle stretching and breathing — suitable for beginners",
      "Can be added to any camping or glamping package",
      "Ask our team for session times and prices",
    ],
    image: "/images/packages/yoga-outdoor.webp",
    illustrative: true,
  },
  {
    id: "nature-meditation",
    tab: "wellness",
    name: "Meditation in Nature",
    audience: "Everyone",
    duration: "Guided session",
    price: "Included",
    priceNote: "with Family Glamping & Luxury Forest Escape",
    summary: "Find peace in nature with a calm, guided meditation.",
    highlights: ["Guided meditation", "Relaxation & mindfulness", "Included in glamping stays"],
    details: [
      "Guided meditation and relaxation in a quiet forest setting",
      "Mindful breathing and listening to the forest",
      "Included with the Family Glamping and Luxury Forest Escape packages",
      "Available on request for other guests",
    ],
    image: "/images/packages/meditation-sound.webp",
    illustrative: true,
  },

  // ── Groups ───────────────────────────────────────────────────────────
  {
    id: "friends-family",
    tab: "groups",
    name: "Friends & Family Groups",
    audience: "Groups",
    duration: "Custom plan",
    price: "Custom quote",
    priceNote: "based on group size",
    summary: "Nature, camping and quality time together.",
    highlights: ["Group camping", "Nature fun", "Quality time together"],
    details: ["Camping and nature activities for your group", "Plan built around your dates and group size"],
    image: "/images/packages/group-hiking.webp",
    illustrative: true,
  },
  {
    id: "school-university",
    tab: "groups",
    name: "School & University Groups",
    audience: "Groups",
    duration: "Custom plan",
    price: "Custom quote",
    priceNote: "based on group size",
    summary: "Educational forest visits and outdoor activities.",
    highlights: ["Educational forest visit", "Outdoor activities", "Biodiversity learning"],
    details: ["Educational visit to the rainforest", "Outdoor and team activities", "Biodiversity and conservation learning"],
    image: "/images/field/education-centre.webp",
  },
  {
    id: "corporate",
    tab: "groups",
    name: "Corporate / Organisation Groups",
    audience: "Groups",
    duration: "Custom plan",
    price: "Custom quote",
    priceNote: "based on group size",
    summary: "Nature retreats, relaxation and team building.",
    highlights: ["Nature retreat", "Relaxation", "Team building"],
    details: ["Nature retreat and relaxation", "Team-building activities", "Customised itinerary"],
    image: "/images/field/kelani-river.webp",
  },
];

export const addOns = [
  { name: "Airport transfer (optional)", value: "CMB ↔ Makandawa Forest · USD 50–92 one way" },
];

export const services = [
  "Guided tours & nature guides",
  "Comfortable accommodation",
  "Delicious local & international meals",
  "Airport pickup & drop-off",
  "Safety & first aid support",
  "Customised itineraries",
];

export const bookingEmail = "chathuka500@gmail.com";
