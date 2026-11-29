import type { Collection } from "./types";

export const collections: Collection[] = [
  {
    id: "heritage-vault",
    name: "The Heritage Vault",
    tagline: "Centuries, kept in glass",
    description:
      "Authenticated pieces from French and Venetian houses, c. 1760–1920. Each arrives with a provenance dossier.",
    image: "/images/products/chateau-verre.jpg",
    accent: "#b08a52",
  },
  {
    id: "quiet-modern",
    name: "Quiet Modern",
    tagline: "Architecture, distilled",
    description:
      "Slim brass, blackened bronze and honest geometry for apartments and contemporary wings.",
    image: "/images/products/seraphine-arch.jpg",
    accent: "#8e8677",
  },
  {
    id: "gilded-whimsy",
    name: "Gilded Whimsy",
    tagline: "The decorative impulse",
    description:
      "Sunbursts, plaster petals and hand-blown curiosities — pieces that behave like sculpture.",
    image: "/images/products/lune-minuit.jpg",
    accent: "#a4795c",
  },
  {
    id: "grand-appartement",
    name: "Grand Appartement",
    tagline: "For rooms that ask for more",
    description:
      "Monumental commissions for stair halls, ballrooms and galleries where scale is the story.",
    image: "/images/products/triptych-palais.jpg",
    accent: "#7b6a52",
  },
];

export const getCollection = (id: string) =>
  collections.find((collection) => collection.id === id);
