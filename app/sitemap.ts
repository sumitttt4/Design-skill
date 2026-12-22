import type { MetadataRoute } from "next";
import { posts } from "./blog/posts";
import { docPages, hrefFor } from "./docs/navigation";

export const dynamic = "force-static";

const site = "https://designskill.site";
const lastModified = new Date("2026-12-22");

export default function sitemap(): MetadataRoute.Sitemap {
  const examples = ["low-tide", "sitenote", "spoke", "directions", "halo", "ledgerline", "lumen", "console"];
  return [
    { url: `${site}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${site}/llms`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/llms.txt`, lastModified, changeFrequency: "weekly", priority: 0.8 },
    { url: `${site}/blog`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    ...posts.map((p) => ({
      url: `${site}/blog/${p.slug}`,
      lastModified: new Date(p.date),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...docPages.map((p) => ({
      url: site + hrefFor(p.slug),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: p.slug ? 0.75 : 0.9,
    })),
    ...examples.map((e) => ({
      url: `${site}/examples/${e}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
