import type { MetadataRoute } from "next";
import { directions } from "@/data/directions";
import { services } from "@/data/services";
import { getBaseUrl } from "@/lib/baseUrl";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${baseUrl}/kak-prohodit`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...directions.map(
      (d): MetadataRoute.Sitemap[number] => ({
        url: `${baseUrl}/${d.slug}`,
        changeFrequency: "weekly",
        priority: 0.9,
      }),
    ),
    {
      url: `${baseUrl}/contacts`,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: `${baseUrl}/services/${s.slug}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...serviceRoutes];
}

