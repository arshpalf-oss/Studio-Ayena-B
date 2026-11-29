/**
 * Configuration for the bespoke commission builder.
 * All prices in INR (₹), added on top of the silhouette base price.
 */

export type AtelierOption = {
  id: string;
  name: string;
  description: string;
  price: number;
  swatch?: string;
  texture?: "metal" | "wood" | "lacquer" | "plaster" | "glass";
};

export const silhouettes: (AtelierOption & {
  ratio: number;
  radius: string;
  monogram: string;
})[] = [
  {
    id: "arch",
    name: "Arched Portal",
    description: "Cathedral curve for hallways and landings.",
    price: 0,
    ratio: 0.48,
    radius: "50% 50% 2px 2px / 34% 34% 2px 2px",
    monogram: "A",
  },
  {
    id: "rectangle",
    name: "Salon Rectangle",
    description: "Baroque proportion with a straight crown.",
    price: 0,
    ratio: 0.62,
    radius: "2px",
    monogram: "R",
  },
  {
    id: "oval",
    name: "Oval Céleste",
    description: "The dressing-room oval, enlarged.",
    price: 180000,
    ratio: 0.56,
    radius: "50%",
    monogram: "O",
  },
  {
    id: "round",
    name: "Lune Round",
    description: "Pure geometry, quietly modern.",
    price: 240000,
    ratio: 1,
    radius: "50%",
    monogram: "L",
  },
  {
    id: "octagon",
    name: "Octagon Salle",
    description: "Eight facets for Regency rooms.",
    price: 320000,
    ratio: 0.78,
    radius: "0",
    monogram: "S",
  },
  {
    id: "triptych",
    name: "Triptych",
    description: "Three panels, one cornice. Grand scale.",
    price: 860000,
    ratio: 0.58,
    radius: "50% 50% 2px 2px / 22% 22% 2px 2px",
    monogram: "T",
  },
  {
    id: "sunburst",
    name: "Sunburst",
    description: "Radiating rays around a convex plate.",
    price: 520000,
    ratio: 1,
    radius: "50%",
    monogram: "S",
  },
  {
    id: "crest",
    name: "Crested Panel",
    description: "Rectangular plate under a carved cartouche.",
    price: 410000,
    ratio: 0.66,
    radius: "2px",
    monogram: "C",
  },
];

export const frames: (AtelierOption & { hex: string; edge: string })[] = [
  {
    id: "gold",
    name: "23kt Water-Gilt",
    description: "Hand-laid leaf, toned to a soft antique burnish.",
    price: 465000,
    hex: "#b99653",
    edge: "#8c6f39",
  },
  {
    id: "champagne",
    name: "Champagne Brass",
    description: "Brushed solid brass with a warm, low sheen.",
    price: 235000,
    hex: "#cdb48c",
    edge: "#9d8560",
  },
  {
    id: "blackened",
    name: "Blackened Bronze",
    description: "Chemically darkened, waxed, near-black.",
    price: 185000,
    hex: "#302c27",
    edge: "#14120f",
  },
  {
    id: "oak",
    name: "Patinated Oak",
    description: "Open-grained oak, limed then waxed.",
    price: 145000,
    hex: "#a2835e",
    edge: "#6f573b",
  },
  {
    id: "plaster",
    name: "Tadelakt Plaster",
    description: "Troweled lime plaster, sealed matte.",
    price: 210000,
    hex: "#e2d5bf",
    edge: "#c3b397",
  },
  {
    id: "ebony",
    name: "Ebonised Mahogany",
    description: "Hand-rubbed black lacquer over mahogany.",
    price: 345000,
    hex: "#211d19",
    edge: "#0b0a09",
  },
  {
    id: "pearl",
    name: "Pearl Lacquer",
    description: "Twelve coats, hand-flatted, faint shimmer.",
    price: 195000,
    hex: "#eee6d9",
    edge: "#d3c8b6",
  },
  {
    id: "silver",
    name: "Antique Silver Leaf",
    description: "Silver leaf with a deliberately grey tarnish.",
    price: 390000,
    hex: "#b9bcb8",
    edge: "#8c8f8b",
  },
];

export const glasses: (AtelierOption & { wash: string })[] = [
  {
    id: "clear",
    name: "Clear Low-Iron",
    description: "True, bright reflection with no green cast.",
    price: 0,
    wash: "linear-gradient(135deg, rgba(255,255,255,0.22), rgba(180,195,200,0.16), rgba(255,255,255,0.3))",
  },
  {
    id: "antique",
    name: "Antiqued Mercury",
    description: "Warm sepia patina, hand-aged in Venice.",
    price: 165000,
    wash: "linear-gradient(135deg, rgba(226,205,168,0.4), rgba(168,143,105,0.25), rgba(240,226,198,0.35))",
  },
  {
    id: "smoked",
    name: "Smoked Bronze",
    description: "Moody, low-light, quietly dramatic.",
    price: 125000,
    wash: "linear-gradient(135deg, rgba(70,60,48,0.55), rgba(40,35,29,0.4), rgba(95,82,66,0.4))",
  },
  {
    id: "bevel",
    name: "Hand-Beveled",
    description: "A prismatic edge that catches every lamp.",
    price: 98000,
    wash: "linear-gradient(125deg, rgba(255,255,255,0.5), rgba(205,215,215,0.2), rgba(255,255,255,0.42))",
  },
  {
    id: "etched",
    name: "Etched Border",
    description: "Hand-engraved vine border, Venetian method.",
    price: 285000,
    wash: "linear-gradient(120deg, rgba(255,255,255,0.4), rgba(232,224,208,0.3), rgba(255,255,255,0.5))",
  },
];

export const sizeOptions = [
  { id: "petite", name: "Petite", h: 120, w: 70, factor: 0.55, note: "Powder room, entry" },
  { id: "salon", name: "Salon", h: 180, w: 100, factor: 1, note: "Drawing room, landing" },
  { id: "grand", name: "Grand", h: 230, w: 130, factor: 1.55, note: "Stair hall, dining" },
  { id: "monumental", name: "Monumental", h: 290, w: 170, factor: 2.35, note: "Ballroom, gallery" },
];

export const basePrice = 685000;

export const engravingPrice = 69000;

export const atelierSteps = [
  {
    index: "01",
    title: "Consultation",
    body: "A 45-minute call with the atelier — dimensions, light, architecture, existing collection.",
  },
  {
    index: "02",
    title: "Drawing",
    body: "Elevation and material samples sent within five working days. Revisions are unlimited.",
  },
  {
    index: "03",
    title: "Making",
    body: "Carving, gesso, gilding and glass, by hand. You receive photographs at every stage.",
  },
  {
    index: "04",
    title: "Installation",
    body: "Crated, shipped and hung by our fitters, with a ten-year structural guarantee.",
  },
];


/* ---------- Additional commission layers ---------- */

export const bevels = [
  { id: "none", name: "Flat polished edge", description: "Clean, invisible join.", price: 0 },
  { id: "bevel", name: "Hand-beveled", description: "A 20 mm prismatic edge that catches lamplight.", price: 98000 },
  { id: "stepped", name: "Stepped & faceted", description: "Two bevels with a carved fillet between.", price: 165000 },
];

export const mounts = [
  { id: "cleat", name: "French cleat (wall)", description: "Flush, concealed, load tested.", price: 0 },
  { id: "easel", name: "Easel foot (floor)", description: "Leans at 2°, no wall drilling.", price: 45000 },
  { id: "floor", name: "Free-standing plinth", description: "Walnut plinth with levelling feet.", price: 185000 },
  { id: "tilt", name: "Tilting brackets", description: "Adjustable 0–12° for dressing rooms.", price: 68000 },
];

export const illuminations = [
  { id: "none", name: "Unlit", description: "Daylight only.", price: 0 },
  { id: "halo", name: "Warm halo backlight", description: "2700K LED wash, dimmable via app.", price: 240000 },
  { id: "sconce", name: "Twin brass sconces", description: "Integrated candle-style lights.", price: 380000 },
];

export const plaques = [
  { id: "brass", name: "Brass", hex: "#b99653", price: 0 },
  { id: "silver", name: "Silver", hex: "#b9bcb8", price: 12000 },
  { id: "black", name: "Blackened bronze", hex: "#302c27", price: 9000 },
];

export const scripts = [
  { id: "roman", name: "Roman capitals", className: "tracking-[0.24em] uppercase" },
  { id: "italic", name: "Italic serif", className: "italic" },
  { id: "spaced", name: "Wide spaced", className: "tracking-[0.42em] uppercase" },
];

export const patinas = [
  { id: "matte", name: "Matte", adjust: 1, note: "As made" },
  { id: "bright", name: "Brightened", adjust: 1.04, note: "+4%" },
  { id: "antique", name: "Hand-antiqued", adjust: 1.07, note: "+7%" },
  { id: "distressed", name: "Distressed", adjust: 1.12, note: "+12%" },
];
