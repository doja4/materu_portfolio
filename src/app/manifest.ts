import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Materu — Digital Products",
    short_name: "Materu",
    description: "Websites, software products, visual design and engineering by Materu.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#f2ecdf",
    theme_color: "#171411",
    categories: ["design", "education", "productivity"],
    shortcuts: [
      { name: "Projects", short_name: "Projects", url: "/#projects", icons: [{ src: "/brand/materu-app-icon-192.png", sizes: "192x192", type: "image/png" }] },
      { name: "Contact Materu", short_name: "Contact", url: "/contact", icons: [{ src: "/brand/materu-app-icon-192.png", sizes: "192x192", type: "image/png" }] },
    ],
    icons: [
      { src: "/brand/materu-app-icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/brand/materu-app-icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/brand/materu-app-icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
