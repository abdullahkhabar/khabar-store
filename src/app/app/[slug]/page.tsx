
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getAppBySlug, getApps } from "@/lib/data";
import AppDetailsContent from "@/components/AppDetailsContent";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://khabarstore.vercel.app"
).replace(/\/$/, "");

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const app = await getAppBySlug(params.slug);

  if (!app || !app.published) {
    return {
      title: "Application Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${app.name} for Android | Download APK`;

  const description = (
    app.description ||
    `Discover ${app.name}, an Android ${app.kind} on Khabar Store. Explore its features, screenshots, and download information.`
  )
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 160);

  const pageUrl = `${siteUrl}/app/${encodeURIComponent(app.slug)}`;
  const image = app.icon_url || undefined;

  return {
    title,
    description,
    alternates: {
      canonical: pageUrl,
    },
    keywords: [
      app.name,
      `${app.name} APK`,
      `${app.name} Android`,
      app.kind === "game" ? "Android Games" : "Android Apps",
      app.category,
      app.developer,
      "Khabar Store",
    ].filter(Boolean),
    openGraph: {
      type: "website",
      locale: "en_US",
      url: pageUrl,
      siteName: "Khabar Store",
      title,
      description,
      images: image
        ? [{ url: image, alt: `${app.name} icon` }]
        : [],
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images: image ? [image] : [],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
      },
    },
  };
}

export default async function AppDetails({
  params,
}: {
  params: { slug: string };
}) {
  const app = await getAppBySlug(params.slug);

  if (!app || !app.published) {
    notFound();
  }

  const allApps = await getApps();

  const sameCategoryApps = allApps.filter(
    (item) =>
      item.published &&
      item.id !== app.id &&
      item.kind === app.kind &&
      item.category === app.category
  );

  const otherApps = allApps.filter(
    (item) =>
      item.published &&
      item.id !== app.id &&
      item.kind === app.kind &&
      item.category !== app.category
  );

  const relatedApps = [...sameCategoryApps, ...otherApps].slice(0, 3);

  const downloadUrl = `/api/download/${encodeURIComponent(app.slug)}`;

  return (
    <AppDetailsContent
      app={app}
      relatedApps={relatedApps}
      downloadUrl={downloadUrl}
    />
  );
}
