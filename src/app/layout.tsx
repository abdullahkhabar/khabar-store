
import type { Metadata } from "next";
import "./globals.css";

import StoreHeader from "@/components/StoreHeader";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://khabar-store.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Khabar Store | Discover, Play, Enjoy",
    template: "%s | Khabar Store",
  },

  description:
    "Khabar Store is your destination to discover and download Android games and applications.",

  applicationName: "Khabar Store",

  keywords: [
    "Khabar Store",
    "Android Apps",
    "Android Games",
    "APK Download",
    "تحميل تطبيقات",
    "تحميل ألعاب",
    "ألعاب أندرويد",
    "تطبيقات أندرويد",
  ],

  alternates: {
    canonical: "/",
  },

  verification: {
    google: "ylwFvicpdYtkXlcvXRlFdwC5KYO27co0TvF3WXscgV8",
  },

  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },

  openGraph: {
    title: "Khabar Store | Discover, Play, Enjoy",
    description:
      "Discover, explore and download Android games and applications with Khabar Store.",
    url: siteUrl,
    siteName: "Khabar Store",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Khabar Store | Discover, Play, Enjoy",
    description:
      "Your Android destination for discovering games and applications.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <StoreHeader />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
