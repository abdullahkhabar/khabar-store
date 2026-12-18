
import type { MetadataRoute } from "next";
import { getApps } from "@/lib/data";

const base =
  process.env.NEXT_PUBLIC_SITE_URL || "https://khabar-store.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const apps = await getApps();
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
    },
    {
      url: `${base}/games`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/apps`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/categories`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
    },
    {
      url: `${base}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
    },
    {
      url: `${base}/privacy`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${base}/terms`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  const appPages: MetadataRoute.Sitemap = apps.map((app) => ({
    url: `${base}/app/${encodeURIComponent(app.slug)}`,
    lastModified: app.created_at
      ? new Date(app.created_at)
      : now,
    changeFrequency: "weekly",
    priority: app.featured ? 0.9 : 0.8,
  }));

  return [...staticPages, ...appPages];
}
