export type JournalPost = {
  slug: string;
  title: string;
  category: string;
  readingTime: string;
  date: string;
  excerpt: string;
  image: string;
  focus?: string;
  body: string[];
};

export const journalPosts: JournalPost[] = [
  {
    slug: "reading-the-foxing",
    title: "How to read the foxing on an antique plate",
    category: "Collecting",
    readingTime: "6 min",
    date: "14 November 2025",
    excerpt:
      "The black speckle across an old mirror is not dirt — it is tin corrosion, and it tells you almost everything about how a mirror has lived.",
    image: "/images/products/odette-venetian.jpg",
    focus: "55% 45%",
    body: [
      "Foxing begins at the edge, where the silvering meets air. Moisture creeps under the backing and oxidises the tin amalgam, leaving the peppery bloom collectors prize and conservators quietly monitor.",
      "A mirror that has been stored in a damp cellar will show dense foxing across the whole plate within a decade. One that has hung in a dry, gas-lit drawing room may show only a delicate lace at the corners — and that lace is a receipt for a good century.",
      "We photograph every plate at three raking angles and include the images in the provenance dossier. If the foxing is heavier than the description suggests, the piece comes back to us at our cost.",
    ],
  },
  {
    slug: "the-room-before-the-mirror",
    title: "The room before the mirror",
    category: "Interiors",
    readingTime: "8 min",
    date: "30 October 2025",
    excerpt:
      "Proportion, light and the one measurement most people forget. A short guide to choosing a mirror for a room you already love.",
    image: "/images/products/seraphine-arch.jpg",
    focus: "50% 48%",
    body: [
      "Measure the wall, then measure the most important object on it. A mirror should relate to something — a console, a bed, a doorway — rather than float in the middle of a field of plaster.",
      "In a hallway, hang the bottom edge at eye level and let the mirror reflect something worth seeing: a window, a staircase, a single lamp. A mirror pointed at a blank wall is an expensive rectangle.",
      "In a bedroom, the top of an oval should sit roughly a handspan above the headboard, and the plate should be wide enough to dress in front of. Anything under 80 centimetres is decoration, not furniture.",
    ],
  },
  {
    slug: "inside-the-gilding-room",
    title: "Inside the gilding room",
    category: "Atelier",
    readingTime: "5 min",
    date: "12 October 2025",
    excerpt:
      "Red bole, a rabbit-skin glue, and 4000 leaves of gold. What actually happens in the eleven weeks between drawing and hanging.",
    image: "/images/products/chateau-verre.jpg",
    focus: "50% 30%",
    body: [
      "Gilding is a sequence of controlled delays. The frame is carved, sized, gessoed in six passes, sanded, then painted with red bole so that any wear in the years to come reveals warmth rather than raw timber.",
      "The leaf is laid wet, one 8-centimetre square at a time, with a gilder's tip — a flat squirrel brush you breathe on to lift the gold by static. A mirror of 2 metres takes 4,000 leaves and four days.",
      "Then it is toned, deliberately and unevenly, with a dilute shellac and a little rottenstone. This is the step that separates gilding from a gold-coloured frame: the low points go matte, the high points stay bright.",
    ],
  },
  {
    slug: "mirrors-in-small-rooms",
    title: "Seven ways mirrors make small rooms feel inevitable",
    category: "Interiors",
    readingTime: "7 min",
    date: "22 September 2025",
    excerpt:
      "Not simply ‘they make a room look bigger’. Placement, reflection and the colour of the plate all matter more than size.",
    image: "/images/products/noir-rivoli.jpg",
    focus: "45% 45%",
    body: [
      "A mirror does not add light; it repeats it. The practical instruction is therefore simple: point it at the brightest thing in the room, not the emptiest.",
      "Antiqued glass reads warmer and softer than ultra-clear low-iron. In a small, cool-facing room, a slightly foxed plate can do more for the atmosphere than a perfect one.",
      "Lean, don't hang, where floor allows: a leaning mirror creates depth without the formality of a fixed object, and it can move when you rearrange the furniture.",
    ],
  },
  {
    slug: "commissioning-a-triptych",
    title: "Commissioning a triptych: a client diary",
    category: "Commissions",
    readingTime: "9 min",
    date: "04 September 2025",
    excerpt:
      "From the first elevation to the final hang in a panelled salon in the 7th — twelve weeks, three panels, one very patient cornice.",
    image: "/images/products/triptych-palais.jpg",
    focus: "50% 42%",
    body: [
      "The brief arrived with photographs of a salon and a single sentence: ‘the wall is 3.4 metres and it is boring.’ We measured the cornice, the dado and the light, and drew three options by hand.",
      "The chosen elevation set the centre panel at 92 centimetres with 78-centimetre flanks, arched to echo the door heads. The carving was reduced by 30 per cent in scale so it would not fight the boiserie.",
      "Installation took a day. The fitters levelled all three panels against the cornice rather than the floor, because in a 19th-century building the cornice is the honest line.",
    ],
  },
  {
    slug: "care-for-gilded-frames",
    title: "Care for gilded frames, without ruining them",
    category: "Care",
    readingTime: "4 min",
    date: "18 August 2025",
    excerpt:
      "Most damage to gold leaf is caused by well-meaning cleaning. Here is the five-minute routine we recommend to every client.",
    image: "/images/products/celeste-oval.jpg",
    focus: "50% 25%",
    body: [
      "Dust is the enemy, water is the assassin. Gilding sits on a gesso ground that will lift the moment it is wiped with a damp cloth, taking the leaf with it.",
      "Use a dry goat-hair brush, working with the direction of the carving, and hold a vacuum nozzle well away from the surface rather than touching it.",
      "For glass, apply a pH-neutral cleaner to a cloth — never to the plate — and keep fluids away from the frame edge, where they will wick under the rebate and begin the foxing you spent years admiring.",
    ],
  },
];

export const getPost = (slug: string) =>
  journalPosts.find((post) => post.slug === slug);
