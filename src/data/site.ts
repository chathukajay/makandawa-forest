/**
 * Every word on the page that is not species data.
 * Items marked [EDIT] are placeholders for the group to complete.
 */

export const nav = [
  { label: "Discover", href: "#discover" },
  { label: "Biodiversity", href: "#biodiversity" },
  { label: "Experiences", href: "#experiences" },
  { label: "Research", href: "#research" },
  { label: "Conserve", href: "#conservation" },
  { label: "Quiz", href: "#quiz" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
  { label: "About", href: "#about" },
];

export const refs = {
  lakpura: { label: "Lakpura — Makandawa Rain Forest", url: "https://lakpura.com/makandawa-rain-forest" },
  lakpuraDe: { label: "Lakpura — Makandawa Rain Forest (wildlife & climate)", url: "https://www.lakpura.com/de/pages/makandawa-rain-forest" },
  loveSL: { label: "Love Sri Lanka — Makandawa Forest Reserve", url: "https://lovesrilanka.org/?p=4657" },
  loveSLCave: { label: "Love Sri Lanka — Belilena Cave", url: "https://lovesrilanka.org/?p=4655" },
  uma: { label: "Travel with Uma — Makandawa Rain Forest", url: "https://travelwithuma.com/national-park/makandawa-rain-forest" },
  blueLanka: { label: "Blue Lanka Tours — Makandawa Forest", url: "https://www.bluelankatours.com/?p=48705" },
  slTravel: { label: "Sri Lanka Travel Pages — Makandawa Forest Reserve", url: "https://srilankatravelpages.com/?p=37123" },
  wikiKitulgala: { label: "Wikipedia — Kitulgala", url: "https://en.wikipedia.org/wiki/Kitulgala" },
  wikiBelilena: { label: "Wikipedia — Belilena Cave", url: "https://en.wikipedia.org/wiki/Belilena" },
  kba: { label: "Key Biodiversity Areas — Kithulgala (15306)", url: "https://www.keybiodiversityareas.org/site/factsheet/15306" },
  iba: { label: "BirdLife DataZone — Kithulgala IBA", url: "https://datazone.birdlife.org/site/factsheet/kithulgala-iba-sri-lanka/details" },
  iucn: { label: "IUCN Red List of Threatened Species", url: "https://www.iucnredlist.org/" },
  forestDept: { label: "Forest Department of Sri Lanka", url: "https://www.forestdept.gov.lk/" },
  osm: { label: "OpenStreetMap contributors (map data)", url: "https://www.openstreetmap.org/copyright" },
};

export const hero = {
  eyebrow: "Kitulgala · Sri Lanka",
  title: "Makandawa",
  kicker: "Enter the world of the rainforest",
  heading: "Discover Makandawa — Where Nature Tells Its Story",
  subtitle: "Explore the biodiversity, beauty and hidden treasures of Kitulgala.",
  cta: "Explore the forest",
  scenes: [
    { n: "01", label: "Enter the canopy" },
    { n: "02", label: "A living ecosystem" },
    { n: "03", label: "Follow the river" },
  ],
  statement: ["Some places are more than forests.", "They are living ecosystems."],
  river: {
    label: "Rivers & rainforest",
    line: "Forests like Makandawa guard the water that flows into the Kelani River.",
  },
};

export const discover = {
  eyebrow: "01 — Discover Makandawa",
  heading: "A lowland rainforest on the banks of the Kelani",
  body: [
    "Makandawa Forest Reserve lies beside Kitulgala in Kegalle District, Sabaragamuwa Province, in Sri Lanka's wet zone. It is a watershed forest of the Kelani River valley.",
    "It is described as a secondary lowland rainforest — forest that has regenerated after earlier disturbance — yet it still shelters a remarkable share of Sri Lanka's endemic wildlife. Visitors usually reach it by crossing the river by boat near Kitulgala.",
  ],
  cards: [
    { k: "Gazetted", v: "1903", note: "Gazette No. 5911 (≈192 ha at declaration)" },
    { k: "Forest type", v: "Lowland wet zone", note: "Secondary lowland rainforest" },
    { k: "Commonly cited area", v: "1,155 ha", note: "Figures differ between sources" },
    { k: "Elevation (KBA)", v: "100–820 m", note: "Kithulgala Key Biodiversity Area" },
  ],
};

export const stats = [
  { value: 54, suffix: "", label: "Bird species recorded", note: "Reported by Love Sri Lanka & Lakpura" },
  { value: 411, suffix: "", label: "Species recorded", note: "Fish, amphibians, reptiles, birds, mammals & butterflies (Travel with Uma)" },
  { value: 119, suffix: "", label: "Of them endemic", note: "Reported by the same source — to be verified" },
  { value: 1903, suffix: "", label: "Year gazetted", note: "Forest reserve declaration" },
];

export type Experience = {
  title: string;
  where: "reserve" | "kitulgala";
  body: string;
  tip: string;
  image: string;
  wiki?: string;
};

export const experiences: Experience[] = [
  {
    title: "Guided nature walks",
    where: "reserve",
    body: "Walk forest trails past clear streams and natural pools with a local guide. Guides are strongly recommended where paths are unmarked.",
    tip: "Wear anti-leech socks — leeches are common in wet weather.",
    image: "/images/field/forest-path.webp",
  },
  {
    title: "Birdwatching",
    where: "reserve",
    body: "Kitulgala is famous among birders for rainforest endemics such as the Green-billed Coucal and Sri Lanka Grey Hornbill. Early morning is the most productive time.",
    tip: "Start at dawn, move quietly and bring binoculars.",
    image: "/images/species/yellow-fronted-barbet.webp",
  },
  {
    title: "Wildlife photography",
    where: "reserve",
    body: "Butterflies, giant squirrels, lizards and canopy birds reward patient photographers. Shoot without flash and never bait or disturb wildlife.",
    tip: "A long lens lets you keep a respectful distance.",
    image: "/images/gallery/butterflies.webp",
  },
  {
    title: "Nature education",
    where: "reserve",
    body: "Learn to read the rainforest: canopy layers, endemic species, watershed protection and how a regenerating forest heals.",
    tip: "Join our campaign's learning activities at the exhibition stall.",
    image: "/images/field/education-centre.webp",
  },
  {
    title: "White-water rafting",
    where: "kitulgala",
    body: "Kitulgala is Sri Lanka's best-known rafting destination. Trips run on the Kelani River with licensed operators, starting a few kilometres upstream of the town.",
    tip: "Book only with licensed operators; helmets and life jackets always.",
    image: "/media/stills/river-raft.webp",
  },
  {
    title: "River experiences",
    where: "kitulgala",
    body: "In drier months the Kelani is shallow and wide near Kitulgala. River levels can rise quickly after rain, so always follow local advice.",
    tip: "Never enter the river after heavy rain or alone.",
    image: "/images/field/kelani-river.webp",
  },
  {
    title: "Belilena Cave & film history",
    where: "kitulgala",
    body: "Visit the prehistoric Belilena Cave near Kitulgala and the site on the Kelani where The Bridge on the River Kwai (1957) was filmed — only the concrete foundations remain.",
    tip: "Do not touch cave deposits; avoid flash inside the cave.",
    image: "/images/gallery/belilena-cave.webp",
  },
  {
    title: "Responsible camping",
    where: "kitulgala",
    body: "Camp only at designated or permitted sites in the wider Kitulgala area, with permission from the landowner or authority. Our 'Wild Escape' campaign promotes leave-no-trace camping.",
    tip: "Confirm any camping inside the reserve with the Forest Department first.",
    image: "/images/gallery/camping-tent.webp",
  },
];

export const research = {
  eyebrow: "04 — Research & Learning Centre",
  heading: "Learning the forest, one species at a time",
  intro:
    "Our campaign's research and learning centre introduces visitors to how scientists study a rainforest — and how anyone can help. Details of the centre below are placeholders for our group to complete.",
  pillars: [
    { title: "Biodiversity research", body: "Recording which species live where, and how populations change over time." },
    { title: "Wildlife & plant identification", body: "Using field guides, photographs and expert help to name species correctly." },
    { title: "Environmental education", body: "Workshops and exhibition sessions on rainforest ecology for students and visitors." },
    { title: "Conservation awareness", body: "Sharing why the forest matters and what everyday actions protect it." },
    { title: "Why science matters", body: "Verified records guide protection decisions — guesses cannot." },
    { title: "Learn with us", body: "Opportunities for students and visitors to join observation and learning activities." },
  ],
  placeholders: [
    { k: "Centre name", v: "[EDIT] Name of your research & learning centre" },
    { k: "Location", v: "[EDIT] Where it is, or 'exhibition stall'" },
    { k: "Partners", v: "[EDIT] Only list confirmed partnerships" },
    { k: "Current activities", v: "[EDIT] Surveys, workshops, field visits" },
    { k: "Contact", v: "[EDIT] Email or social handle" },
  ],
};

export const conservation = {
  eyebrow: "A message for future generations",
  slogan: ["Protect the forest today,", "preserve life for tomorrow."],
  body: "Every tree, every species and every drop of water contributes to the future of our ecosystem.",
  threats: [
    { title: "Deforestation & habitat loss", body: "Clearing and fragmentation leave forest species with nowhere to go." },
    { title: "Pollution & waste", body: "Plastic and litter along trails and rivers harm wildlife and water quality." },
    { title: "Wildlife disturbance", body: "Feeding, chasing or baiting animals changes their natural behaviour." },
    { title: "Unsustainable tourism", body: "Too many visitors without guidance erode trails and stress wildlife." },
  ],
  actions: [
    { title: "Sustainable tourism", body: "Use local guides and operators — tourism income then supports the community that protects the forest." },
    { title: "Community participation", body: "Village guiding groups and local knowledge are the forest's first line of protection." },
    { title: "Environmental responsibility", body: "Carry every piece of waste out with you. Leave only footprints." },
  ],
  posters: [
    { big: "Take nothing", small: "but photographs", tone: "moss" },
    { big: "Leave nothing", small: "but footprints", tone: "amber" },
    { big: "Kill nothing", small: "but time", tone: "cream" },
  ],
};

export const facts = [
  { topic: "Endemic species", front: "What does 'endemic' mean?", back: "A species that occurs naturally in only one place. Many of Makandawa's birds are found nowhere else on Earth but Sri Lanka." },
  { topic: "Name origin", front: "Where does Kitulgala get its name?", back: "From the kitul palm (Caryota urens), whose sap is made into kitul treacle and jaggery." },
  { topic: "History", front: "How old is the reserve?", back: "Makandawa was declared a forest reserve by Gazette No. 5911 on 11 September 1903." },
  { topic: "Prehistory", front: "Who lived here long ago?", back: "Belilena Cave near Kitulgala holds evidence of prehistoric people — remains linked to 'Balangoda Man' have been dated to tens of thousands of years ago." },
  { topic: "Film", front: "A Hollywood connection?", back: "The Bridge on the River Kwai (1957) was filmed on the Kelani River near Kitulgala. Only the bridge's concrete foundations remain." },
  { topic: "Kelani River", front: "Why protect a watershed?", back: "Forest soils soak up monsoon rain and release it slowly, keeping rivers like the Kelani flowing and reducing erosion." },
  { topic: "Adaptation", front: "A butterfly that is a leaf?", back: "The Blue Oakleaf looks exactly like a dead leaf when its wings are closed — perfect camouflage from birds." },
  { topic: "Biodiversity", front: "How many species?", back: "One source reports about 411 animal species recorded here, 119 of them endemic to Sri Lanka." },
];

export type QuizQ = { q: string; options: string[]; answer: number; explain: string };

export const quiz: QuizQ[] = [
  {
    q: "Which river flows beside Makandawa Forest Reserve?",
    options: ["Mahaweli River", "Kelani River", "Kalu River", "Walawe River"],
    answer: 1,
    explain: "Makandawa is a watershed forest of the Kelani River valley at Kitulgala.",
  },
  {
    q: "Kitulgala is named after which plant?",
    options: ["Coconut palm", "Kitul (fishtail) palm", "Na tree", "Bamboo"],
    answer: 1,
    explain: "'Kitul' refers to the kitul palm, Caryota urens.",
  },
  {
    q: "What does 'endemic species' mean?",
    options: ["A dangerous species", "A species found naturally in only one place", "A migratory species", "A species kept in zoos"],
    answer: 1,
    explain: "Endemic species occur naturally in only one place — for many here, only Sri Lanka.",
  },
  {
    q: "Which of these birds is endemic to Sri Lanka?",
    options: ["House Sparrow", "Common Myna", "Sri Lanka Grey Hornbill", "Barn Swallow"],
    answer: 2,
    explain: "The Sri Lanka Grey Hornbill is found only in Sri Lanka.",
  },
  {
    q: "What type of forest is Makandawa?",
    options: ["Dry zone thorn forest", "Mangrove forest", "Lowland wet-zone rainforest", "Montane cloud forest"],
    answer: 2,
    explain: "It is a (secondary) lowland rainforest in Sri Lanka's wet zone.",
  },
  {
    q: "Which famous 1957 film was shot near Kitulgala?",
    options: ["Lawrence of Arabia", "The Bridge on the River Kwai", "Jurassic Park", "The Jungle Book"],
    answer: 1,
    explain: "The Bridge on the River Kwai was filmed on the Kelani River near Kitulgala.",
  },
  {
    q: "Which prehistoric cave is near Kitulgala?",
    options: ["Belilena Cave", "Dambulla Cave", "Batatotalena", "Pothgul Lena"],
    answer: 0,
    explain: "Belilena Cave has evidence of prehistoric human occupation.",
  },
  {
    q: "What is the most responsible thing to do with your waste in the forest?",
    options: ["Bury it", "Burn it", "Leave it in a neat pile", "Carry it all back out"],
    answer: 3,
    explain: "Leave no trace — everything you bring in, you carry out.",
  },
];

export type GalleryItem = {
  src?: string;
  wiki?: string;
  title: string;
  caption: string;
  tag: "Scenery" | "River" | "Wildlife" | "Flora" | "Heritage";
};

export const gallery: GalleryItem[] = [
  { src: "/images/field/kelani-river.webp", title: "The Kelani at Kitulgala", caption: "The Kelani River and forested hills — photographed on our field visit.", tag: "River" },
  { src: "/images/field/forest-stream.webp", title: "Forest stream", caption: "A clear, tannin-tinted stream inside the reserve — field visit.", tag: "Scenery" },
  { src: "/images/species/serendib-scops-owl.webp", title: "Serendib Scops Owl", caption: "An endemic owl described to science only in 2004.", tag: "Wildlife" },
  { src: "/images/field/forest-waterfall.webp", title: "Rock pool & cascade", caption: "Water tumbling over rock inside the forest — field visit.", tag: "Scenery" },
  { src: "/images/field/trail-map-sign.webp", title: "Makandawa Reserved Forest", caption: "Trail sign showing routes to waterfalls, Ahas Len Mountain Peak and the Bird Watching Centre — field visit.", tag: "Heritage" },
  { src: "/images/species/green-billed-coucal.webp", title: "Green-billed Coucal", caption: "A rare, secretive endemic of dense undergrowth.", tag: "Wildlife" },
  { src: "/images/field/ferry-road.webp", title: "Ferry Road", caption: "The road down to the river crossing near Kitulgala — field visit.", tag: "Heritage" },
  { src: "/images/field/forest-trail-signs.webp", title: "On the trail", caption: "Marked trail through the forest understorey — field visit.", tag: "Scenery" },
  { src: "/images/species/grizzled-giant-squirrel.webp", title: "Grizzled Giant Squirrel", caption: "Reported as the mammal most often seen at Makandawa.", tag: "Wildlife" },
  { src: "/images/field/education-centre.webp", title: "Learning about the forest", caption: "Forest Conservation Department displays on Makandawa's birds and fish — field visit.", tag: "Heritage" },
  { src: "/media/stills/canopy-mist.webp", title: "Morning mist", caption: "Mist rising over a rainforest canopy — campaign aerial footage.", tag: "Scenery" },
  { src: "/images/species/red-slender-loris.webp", title: "Red Slender Loris", caption: "A rarely seen endemic primate of the night.", tag: "Wildlife" },
  { src: "/images/field/forest-shelter.webp", title: "Forest shelter", caption: "A shelter among the trees — field visit.", tag: "Heritage" },
  { src: "/images/gallery/butterflies.webp", title: "Butterflies of Sri Lanka", caption: "Forest butterflies, including swallowtails and tree nymphs.", tag: "Wildlife" },
  { src: "/images/field/forest-path.webp", title: "Into the understorey", caption: "Tall trunks and leaf litter along the path — field visit.", tag: "Scenery" },
  { src: "/images/gallery/belilena-cave.webp", title: "Belilena Cave", caption: "A prehistoric cave site near Kitulgala.", tag: "Heritage" },
  { wiki: "Caryota urens", title: "Kitul palm", caption: "The palm that gives Kitulgala its name.", tag: "Flora" },
  { src: "/images/field/roadside-hut.webp", title: "Village life", caption: "A roadside hut on the way to the reserve — field visit.", tag: "Heritage" },
  { src: "/images/species/purple-faced-langur.webp", title: "Purple-faced Langur", caption: "An endemic leaf monkey of Sri Lanka's wet zone.", tag: "Wildlife" },
  { src: "/media/stills/river-raft.webp", title: "On the rapids", caption: "Rafting through a forested river valley — campaign footage.", tag: "River" },
];

export type MapPoint = {
  name: string;
  lat: number;
  lng: number;
  kind: "town" | "forest" | "heritage";
  body: string;
  source: { label: string; url: string };
};

/** Only points whose coordinates come from a published source. */
export const mapPoints: MapPoint[] = [
  {
    name: "Kitulgala town",
    lat: 6.99722,
    lng: 80.41111,
    kind: "town",
    body: "Gateway town on the A7 Colombo–Hatton road, beside the Kelani River. Base for rafting and birding.",
    source: refs.wikiKitulgala,
  },
  {
    name: "Kithulgala Key Biodiversity Area (centre point)",
    lat: 6.9667,
    lng: 80.4167,
    kind: "forest",
    body: "Published centre point of the Kithulgala KBA (≈4 km², 100–820 m). This is a reference point, not a trailhead or boundary.",
    source: refs.kba,
  },
  {
    name: "Belilena Cave",
    lat: 7.00222,
    lng: 80.43578,
    kind: "heritage",
    body: "Prehistoric cave site with evidence of early human occupation. Archaeological reserve.",
    source: refs.wikiBelilena,
  },
];

/** From the trail sign photographed at the reserve on our field visit ("A Project by Linea Aqua"). */
export const trailSign = {
  image: "/images/field/trail-map-sign.webp",
  note: "Destinations shown on the 'Makandawa Reserved Forest' trail sign at the reserve (photographed on our field visit). Follow your guide — distances and trail conditions are not shown on the sign.",
  destinations: [
    "Etha Watunu Wala",
    "Ahas Len Mountain Peak",
    "Upper Lenthiri Waterfall",
    "Lenthiri Waterfall",
    "Bird Watching Centre",
    "Pelengaha Yata Wala",
    "Makul Falls",
  ],
};

export const visit = {
  eyebrow: "08 — Visit & Explore",
  heading: "Plan a responsible visit",
  location: [
    "Makandawa Forest Reserve is beside Kitulgala, Kegalle District, Sabaragamuwa Province — roughly 75 km east of Colombo along the A7.",
    "Sources describe reaching the reserve by boat across the Kelani River from near the Kitulgala Rest House. Confirm the current crossing and any entry requirements locally before you go.",
  ],
  mapNote:
    "Map markers use published coordinates only. A verified forest-reserve boundary was not available, so none is drawn. The Kelani River is visible on the base map.",
  guidelines: [
    "Visit with a licensed local guide, especially on unmarked trails.",
    "Stay on paths; do not cut new trails or remove plants, rocks or animals.",
    "Carry all waste back out — including food scraps.",
    "Keep noise low. No music speakers in the forest.",
    "Never feed, chase or bait wildlife. No flash on animals.",
    "Do not light fires; camp only where it is permitted.",
  ],
  safety: [
    "River levels can rise quickly after rain — never cross or swim without local advice.",
    "Leeches are common in wet weather: wear leech socks and long trousers.",
    "Rainfall comes mainly with the two monsoons; trails can be slippery.",
    "Carry water and tell someone your plan; mobile signal may be weak.",
  ],
};

export const project = {
  eyebrow: "09 — About our university project",
  heading: "Wild Escape: Discover Makandawa",
  body:
    "This website is part of our university tourism exhibition and promotional campaign. Visitors scan the QR code at our stall to explore the forest digitally, learn about its biodiversity and support responsible nature tourism.",
  university: "NSBM Green University",
  faculty: "Faculty of Business · Department of Marketing & Tourism",
  module: "Tourism Marketing",
  group: "[EDIT] Group name",
  students: ["[EDIT] Student name 1", "[EDIT] Student name 2", "[EDIT] Student name 3", "[EDIT] Student name 4"],
  objectives: [
    "Promote Makandawa and Kitulgala as a responsible nature-tourism destination.",
    "Raise awareness of the forest's endemic biodiversity.",
    "Encourage conservation and leave-no-trace behaviour.",
    "[EDIT] Add your own objective",
  ],
  activities: ["[EDIT] Field visit / research activity", "[EDIT] Exhibition stall & QR campaign", "[EDIT] Awareness posters & social media"],
  closing: ["Explore nature.", "Discover biodiversity.", "Support conservation."],
};
