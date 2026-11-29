import { db } from "@/db";
import { products, reviews } from "@/db/schema";
import { eq } from "drizzle-orm";
import ProductDetailClient from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

const fallbackProducts: Record<string, any> = {
  "le-grand-versailles": {
    slug: "le-grand-versailles",
    name: "Le Grand Versailles — 240cm Floor Mirror",
    tagline: "Hand-carved linden, 24kt gold leaf, Versailles provenance",
    description: "Conceived after the Galerie des Glaces, Le Grand Versailles is carved from a single linden block, gilded by our maître doreur with 12 leaves of 24kt gold. The glass is French antique, subtly beveled, offering a warm, candlelit reflection rather than sterile clarity. Ideal for entrance halls where it doubles the architecture.",
    story: "In 1981, our founder restored the boiserie of Hôtel de Crillon. The off-cuts inspired a mirror that could hold a room. Forty years later, it remains our most commissioned piece for châteaux and Manhattan townhouses alike.",
    price: 890000,
    originalPrice: null,
    category: "Heritage",
    collection: "Versailles Heritage",
    material: "Carved Linden",
    dimensions: "H 240 × W 110 × D 6 cm",
    finish: "24kt Gold Leaf, antiqued",
    weight: "68 kg — wall-anchored",
    inStock: true,
    featured: true,
    images: [
      "https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/26755502/pexels-photo-26755502.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/39182029/pexels-photo-39182029.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    colors: ["#c9a96e", "#8c6a2e", "#fdfbf7"],
  },
  "nocturne-obsidian-arch": {
    slug: "nocturne-obsidian-arch",
    name: "Nocturne — Obsidian Arch Mirror",
    tagline: "Smoked glass, blackened brass for modern nocturnes",
    description: "A midnight arch — smoked glass set in blackened brass, micro-blasted to a soft gunmetal sheen. Designed for low-light salons, it absorbs glare and returns a moody, cinematic depth. Perfect above a fireplace or bar.",
    story: "Created for a Tribeca loft that wanted “a mirror that behaves like a painting at night.” Now in 200+ homes from Kyoto to Copenhagen.",
    price: 425000,
    originalPrice: 510000,
    category: "Modern",
    collection: "Noir Atelier",
    material: "Smoked Glass & Brass",
    dimensions: "H 190 × W 85 × D 4 cm",
    finish: "Blackened Brass",
    weight: "42 kg",
    inStock: true,
    featured: true,
    images: [
      "https://images.pexels.com/photos/36173241/pexels-photo-36173241.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      "https://images.pexels.com/photos/6821738/pexels-photo-6821738.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
      "https://images.pexels.com/photos/15269290/pexels-photo-15269290.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    ],
    colors: ["#1a1a18", "#2a2926", "#c9a96e"],
  },
};

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  let product: any = null;
  let productReviews: any[] = [];

  try {
    const rows = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
    if (rows.length > 0) {
      product = rows[0];
      const revs = await db.select().from(reviews).where(eq(reviews.productId, product.id));
      productReviews = revs;
    }
  } catch (e) {
    // fallback
  }

  if (!product) {
    product = fallbackProducts[slug] || {
      slug,
      name: slug.replace(/-/g, " ").replace(/\b\w/g, (l: string) => l.toUpperCase()),
      tagline: "Bespoke heirloom mirror — hand-finished in Paris",
      description: "Every Studio Ayena mirror is made to order. This piece can be resized, reframed and reglazed to your exact interior. Book an atelier consultation for a live rendering in your space.",
      story: "Hand-carved and gilded by our atelier in the Marais. Each mirror is a singular commission, signed and numbered.",
      price: 445000,
      originalPrice: null,
      category: "Decorative",
      collection: "Celestial Aesthetic",
      material: "Brass & Glass",
      dimensions: "H 180 × W 90 cm",
      finish: "Champagne Brass",
      weight: "38 kg",
      inStock: true,
      featured: false,
      images: [
        "https://images.pexels.com/photos/17619357/pexels-photo-17619357.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
        "https://images.pexels.com/photos/17619358/pexels-photo-17619358.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
        "https://images.pexels.com/photos/20559523/pexels-photo-20559523.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=800",
      ],
      colors: ["#c9a96e", "#f5f0e8", "#0f0e0c"],
    };
    productReviews = [
      { id: 1, author: "Isabella M.", role: "Interior Designer, Milano", rating: 5, comment: "The gilding is exquisite — it catches morning light like jewellery. Clients adore it.", date: "12 Feb 2026", avatar: "https://i.pravatar.cc/100?img=5" },
      { id: 2, author: "Henri L.", role: "Château Owner, Loire", rating: 5, comment: "Indistinguishable from our 18th-century originals. White-glove delivery was flawless.", date: "28 Jan 2026", avatar: "https://i.pravatar.cc/100?img=8" },
      { id: 3, author: "Sofia K.", role: "Collector, Dubai", rating: 4, comment: "Statement piece for our majlis. Heavy, substantial, true heirloom quality.", date: "03 Jan 2026", avatar: "https://i.pravatar.cc/100?img=9" },
    ];
  }

  // ensure images is array
  if (typeof product.images === "string") {
    try { product.images = JSON.parse(product.images as any); } catch {}
  }

  return <ProductDetailClient product={product} reviews={productReviews} />;
}
