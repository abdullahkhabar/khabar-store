import type { Metadata } from "next";
import "./globals.css";
import StoreHeader from "@/components/StoreHeader";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://khabarstore.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Khabar Store — Android Games & Apps",
    template: "%s | Khabar Store",
  },

  description:
    "Discover Android games and useful applications on Khabar Store. Explore games, download APK files, and enjoy new experiences.",

  applicationName: "Khabar Store",

  keywords: [
    "Khabar Store",
    "Android Games",
    "Android Apps",
    "APK Download",
    "Free Android Games",
    "Mobile Applications",
  ],

  openGraph: {
    title: "Khabar Store — Discover. Play. Enjoy.",
    description:
      "Discover your next favorite Android game or application on Khabar Store.",
    url: siteUrl,
    siteName: "Khabar Store",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Khabar Store — Android Games & Apps",
    description:
      "Discover Android games and useful applications. Discover. Play. Enjoy.",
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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