import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Khabar Store - Android Apps & Games",
    short_name: "Khabar Store",
    description:
      "Discover, explore and download Android games and applications with Khabar Store.",
    start_url: "/?source=pwa",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait-primary",
    background_color: "#0b1220",
    theme_color: "#ff7a00",
    categories: ["shopping", "entertainment"],
    lang: "en",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      {
        name: "Browse Apps",
        short_name: "Apps",
        url: "/apps",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
      {
        name: "Browse Games",
        short_name: "Games",
        url: "/games",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
