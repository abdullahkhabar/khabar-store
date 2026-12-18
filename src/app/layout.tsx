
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
    default: "Khabar Store | Android Games & Apps APK Downloads",
    template: "%s | Khabar Store",
  },

  description:
    "Discover Android games and apps on Khabar Store. Explore new mobile games, useful Android applications, and download APK files.",

  applicationName: "Khabar Store",

  verification: {
    google: "ylwFvicpdYtkXlcvXRlFdwC5KYO27co0TvF3WXscgV8",
  },

  keywords: [
    "Khabar Store",
    "Khabar Store APK",
    "Android Games",
    "Android Apps",
    "APK Downloads",
    "Mobile Games",
    "Android Applications",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Khabar Store | Android Games & Apps",
    description:
      "Discover, explore, and download Android games and applications on Khabar Store.",
    url: siteUrl,
    siteName: "Khabar Store",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary",
    title: "Khabar Store | Android Games & Apps",
    description:
      "Discover Android games and useful applications on Khabar Store.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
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
