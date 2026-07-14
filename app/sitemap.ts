import { MetadataRoute } from "next";
import { articles } from "@/lib/data/articles";
import { categories } from "@/lib/data/site";
import { worldCupCities } from "@/lib/data/world-cup-cities";
import { getAllOriginSlugs } from "@/lib/data/flights-from-content";

const baseUrl = "https://flyfrequentflyer.com";

function toCanonicalUrl(path: string): string {
  // Next.js trailingSlash: true serves every page with a trailing slash.
  const normalized = path.replace(/\/$/, "");
  return normalized === "" ? `${baseUrl}/` : `${baseUrl}${normalized}/`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/blog",
    "/flight-deals",
    "/search",
    "/affordable-air-ticket-booking",
    "/credit-cards",
    "/tools/mileage-calculator",
    "/tools/transfer-points-calculator",
    "/world-cup-2026",
    "/flights-from",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms-of-service",
    "/affiliate-disclosure",
  ];

  const staticPages: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: toCanonicalUrl(route),
    lastModified: new Date(),
    changeFrequency:
      route === "/" || route === "/flight-deals" || route === "/world-cup-2026"
        ? "daily"
        : "weekly",
    priority: route === "/" ? 1 : route === "/world-cup-2026" ? 0.95 : 0.8,
  }));

  const categoryPages: MetadataRoute.Sitemap = categories.map((category) => ({
    url: toCanonicalUrl(`/blog/category/${category.slug}`),
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: category.slug === "world-cup-2026" ? 0.8 : 0.6,
  }));

  const articlePages: MetadataRoute.Sitemap = articles.map((article) => ({
    url: toCanonicalUrl(`/blog/${article.slug}`),
    lastModified: new Date(article.updatedAt || article.publishedAt),
    changeFrequency: "monthly",
    priority: article.category === "world-cup-2026" ? 0.8 : 0.7,
  }));

  const worldCupCityPages: MetadataRoute.Sitemap = worldCupCities.map((city) => ({
    url: toCanonicalUrl(`/world-cup-2026/${city.slug}`),
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.75,
  }));

  const flightsFromPages: MetadataRoute.Sitemap = getAllOriginSlugs().map((slug) => ({
    url: toCanonicalUrl(`/flights-from/${slug}`),
    lastModified: new Date(),
    changeFrequency: "daily",
    priority: 0.7,
  }));

  return [
    ...staticPages,
    ...categoryPages,
    ...articlePages,
    ...worldCupCityPages,
    ...flightsFromPages,
  ];
}
