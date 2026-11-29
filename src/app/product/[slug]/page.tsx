import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/product/ProductGallery";
import ProductPurchase from "@/components/product/ProductPurchase";
import ProductDetails from "@/components/product/ProductDetails";
import Reviews from "@/components/product/Reviews";
import ProductCard from "@/components/ProductCard";
import Reveal from "@/components/Reveal";
import { ArrowRight, Ruler, Shield, Truck } from "@/components/Icons";
import { getProduct, products, averageRating } from "@/data/products";
import { getCollection } from "@/data/collections";
import { formatPrice } from "@/lib/format";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Piece not found" };

  return {
    title: `${product.name} — ${product.subtitle}`,
    description: product.intro,
    alternates: { canonical: `/product/${product.slug}` },
    openGraph: {
      title: `${product.name} · Studio Ayena`,
      description: product.intro,
      images: [{ url: product.images[0].src, alt: product.images[0].alt }],
      type: "website",
    },
  };
}

export default async function ProductPage({ params }: { params: Params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const collection = getCollection(product.collectionId);
  const rating = averageRating(product);
  const related = products
    .filter(
      (entry) =>
        entry.id !== product.id &&
        (entry.collectionId === product.collectionId || entry.category === product.category),
    )
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.intro,
    image: product.images.map((image) => image.src),
    brand: { "@type": "Brand", name: "Studio Ayena" },
    sku: product.id,
    material: product.materials.join(", "),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: rating.toFixed(1),
      reviewCount: product.reviews.length,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "INR",
      availability: product.inStock
        ? "https://schema.org/InStock"
        : "https://schema.org/PreOrder",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="pt-[120px] md:pt-[132px]">
        <div className="shell">
          <nav className="flex flex-wrap items-center gap-2 pb-6 text-[9px] tracking-[0.18em] text-ink/40 uppercase">
            <Link href="/" className="transition-colors hover:text-ink">
              Maison
            </Link>
            <span>/</span>
            <Link href="/shop" className="transition-colors hover:text-ink">
              Collection
            </Link>
            <span>/</span>
            {collection && (
              <>
                <Link
                  href={`/collections/${collection.id}`}
                  className="transition-colors hover:text-ink"
                >
                  {collection.name}
                </Link>
                <span>/</span>
              </>
            )}
            <span className="text-ink/70">{product.name}</span>
          </nav>

          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 xl:gap-24">
            <div className="min-w-0 lg:sticky lg:top-24 lg:self-start">
              <ProductGallery
                images={product.images}
                name={product.name}
                badge={product.badge}
              />
            </div>

            <div className="min-w-0 pb-10 lg:pb-16">
              <Reveal>
                <ProductPurchase product={product} />
              </Reveal>

              <div className="mt-10 space-y-4 border-t border-ink/10 pt-6">
                {[
                  {
                    Icon: Truck,
                    title: "White-glove delivery",
                    body: "Two-person install, levelling and packaging removed. Complimentary above ₹2,50,000.",
                  },
                  {
                    Icon: Ruler,
                    title: "Free scaled placement",
                    body: "Send a photograph of your wall; we return a true-scale composite within 48 hours.",
                  },
                  {
                    Icon: Shield,
                    title: "Provenance & guarantee",
                    body: `${product.madeToOrder ? "Ten-year structural guarantee" : "Full provenance dossier"} · 30-day returns on stock pieces.`,
                  },
                ].map(({ Icon, title, body }) => (
                  <div key={title} className="flex gap-4">
                    <Icon className="mt-0.5 size-4 shrink-0 text-gold" />
                    <div>
                      <p className="text-[10px] tracking-[0.16em] uppercase">{title}</p>
                      <p className="mt-1 text-[11px] leading-5 text-ink/50">{body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ProductDetails product={product} />

      <Reviews reviews={product.reviews} productName={product.name} />

      {related.length > 0 && (
        <section className="border-t border-ink/10 bg-ivory py-16 md:py-20">
          <div className="shell">
            <Reveal className="flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-gold">Also in the vault</p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.4rem)] leading-tight">
                  Pieces that keep good company
                </h2>
              </div>
              <Link
                href="/shop"
                className="link-u hidden items-center gap-2 text-[10px] tracking-[0.2em] uppercase sm:inline-flex"
              >
                View all
                <ArrowRight className="size-3.5" />
              </Link>
            </Reveal>
            <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
              {related.map((entry) => (
                <ProductCard key={entry.id} product={entry} />
              ))}
            </div>
          </div>
        </section>
      )}

      <div className="border-t border-ink/10 bg-parchment/50 py-5">
        <div className="shell flex flex-wrap items-center justify-between gap-3 text-[10px] tracking-[0.14em] text-ink/45 uppercase">
          <span>
            {product.name} · {formatPrice(product.price)} · SKU {product.id.toUpperCase()}
          </span>
          <span>Concierge replies within four hours, seven days</span>
        </div>
      </div>
    </>
  );
}
