import type { MetadataRoute } from "next";
import { allStains } from "@/lib/stains";
import { guides } from "@/lib/guides";

const BASE = "https://out-damned-spot.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/wizard`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/stains`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE}/guides`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/about`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  const stainPages: MetadataRoute.Sitemap = allStains.map((s) => ({
    url: `${BASE}/stains/${s.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const guidePages: MetadataRoute.Sitemap = guides.map((g) => ({
    url: `${BASE}/guides/${g.slug}`,
    lastModified: new Date(g.updated),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...stainPages, ...guidePages];
}