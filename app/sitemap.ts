import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://coastresearchtechnology.com";
  const publishedPaths = ["/", "/about", "/training", "/contact", "/services", "/about-us/our-mission", "/about-us/our-vision"];
  return publishedPaths.map((path) => ({
    url: base + path,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/training" ? 0.9 : 0.6,
  }));
}
