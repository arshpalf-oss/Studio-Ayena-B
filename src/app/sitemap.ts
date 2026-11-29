import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { journalPosts } from "@/data/journal";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://studioayena.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    "",
    "/shop",
    "/atelier",
    "/about",
    "/journal",
    "/contact",
    "/shipping",
    "/care",
    "/gift",
    "/policies/terms",
    "/policies/privacy",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : path === "/shop" ? 0.9 : 0.7,
  }));

  const productRoutes = products.map((product) => ({
    url: `${base}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const collectionRoutes = collections.map((collection) => ({
    url: `${base}/collections/${collection.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const journalRoutes = journalPosts.map((post) => ({
    url: `${base}/journal/${post.slug}`,
    lastModified: now,
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...productRoutes, ...collectionRoutes, ...journalRoutes];
}
