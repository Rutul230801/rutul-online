import type { MetadataRoute } from "next";
import { lastUpdated, projects, site } from "@/data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, lastModified: lastUpdated.iso, changeFrequency: "monthly", priority: 1 },
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}/`,
      lastModified: lastUpdated.iso,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    { url: `${site.url}/privacy/`, lastModified: lastUpdated.iso, changeFrequency: "yearly", priority: 0.2 },
  ];
}
