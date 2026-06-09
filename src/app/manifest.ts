// src\appKATEX_INLINE_OPENmain)\manifest.ts
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MEST School",
    short_name: "MEST",
    description:
      "MEST School - Math, English, Science & Technology Learning Platform",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#000000",
    icons: [
      // Regular icon
      {
        src: "/icons/android-192.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      // Maskable icon (Android adaptive icons এর জন্য)
      {
        src: "/icons/android-192.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "maskable",
      },
      {
        src: "/icons/apple-touch-icon-180.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icons/icon-512x512.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
