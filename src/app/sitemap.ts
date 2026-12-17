import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/carte", priority: 0.9, changeFrequency: "weekly" as const },
    {
      path: "/livraison-services",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/infos-acces",
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      path: "/mentions-legales",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
  ];

  return routes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: new Date("2026-12-17"),
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
