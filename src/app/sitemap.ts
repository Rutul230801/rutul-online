import type { MetadataRoute } from "next";
import { lastUpdated, site } from "@/data/content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${site.url}/`, lastModified: lastUpdated.iso, changeFrequency: "monthly", priority: 1 }];
}
