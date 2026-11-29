export type Category = "Antique" | "Decorative" | "Modern" | "Grand" | "Heritage";

export type Shape =
  | "Arch"
  | "Rectangle"
  | "Oval"
  | "Round"
  | "Sunburst"
  | "Triptych"
  | "Irregular"
  | "Octagonal";

export type ProductImage = {
  src: string;
  alt: string;
  label: string;
  /** CSS object-position for art-directed crops */
  focus?: string;
  /** Scale applied when the image is used as a detail crop */
  zoom?: number;
};

export type ProductReview = {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  home?: string;
};

export type Product = {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  compareAt?: number;
  category: Category;
  collectionId: string;
  era: string;
  materials: string[];
  glass: string;
  shape: Shape;
  dimensions: { h: number; w: number; d: number };
  weightKg: number;
  inStock: boolean;
  madeToOrder: boolean;
  leadTime: string;
  featured: boolean;
  badge?: string;
  stock: number;
  images: ProductImage[];
  intro: string;
  description: string[];
  story: string;
  details: { label: string; value: string }[];
  care: string[];
  reviews: ProductReview[];
  tags: string[];
};

export type Collection = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accent: string;
};

export type CartLine = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  subtitle: string;
  price: number;
  image: string;
  quantity: number;
  sizeLabel?: string;
  finishLabel?: string;
  engraving?: string;
  bespoke?: boolean;
};
