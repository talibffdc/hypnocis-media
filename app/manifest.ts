import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hypnocis Media – Digital Marketing & Web Agency",
    short_name: "Hypnocis Media",
    description:
      "Performance marketing, web engineering, and AI automation for ambitious brands.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F9FF",
    theme_color: "#0F2342",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
