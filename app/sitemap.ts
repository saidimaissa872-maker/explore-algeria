import type { MetadataRoute } from "next";
import { destinations } from "@/data/destinations";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/destinations",
    "/regions",
    "/experiences",
    "/culture",
    "/planner",
    "/favorites",
    "/about",
    "/contact"
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date()
  }));

  const destinationRoutes = destinations.map((destination) => ({
    url: `${siteUrl}/destinations/${destination.slug}`,
    lastModified: new Date()
  }));

  return [...staticRoutes, ...destinationRoutes];
}
