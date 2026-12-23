import type { MetadataRoute } from "next";
import { CLUSTERS, SITE_URL } from "@/lib/site";
import { getAllArticlesMeta } from "@/lib/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/guides/`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/affiliate-disclosure/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/privacy-policy/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/terms-of-service/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/legal-notice/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE_URL}/carlos-eden-lingan-borja/`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${SITE_URL}/contact/`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    ...Object.keys(CLUSTERS).map((c) => ({
      url: `${SITE_URL}/category/${c}/`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.85,
    })),
  ];

  const articles = getAllArticlesMeta().map((art) => ({
    url: `${SITE_URL}/${art.slug}/`,
    lastModified: new Date(art.updatedAt || now),
    changeFrequency: "monthly" as const,
    priority: art.type === "transactional" ? 0.8 : 0.75,
  }));

  return [...staticRoutes, ...articles];
}
