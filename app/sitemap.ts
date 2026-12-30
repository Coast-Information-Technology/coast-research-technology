import {acceleratorList} from "@/lib/training-links";
import {services,servicePath} from "@/lib/engineering";
import type { MetadataRoute } from "next";

// Include only approved, canonical, published pages. Pending pages remain noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://coastresearchtechnology.com";
  const publishedPaths = ["/", "/about", "/training", "/training/pathfinder", "/contact", "/systems-engineering", ...services.map(s=>servicePath(s.slug)), "/training/it-siwes", ...acceleratorList.map(a=>"/training/accelerators/"+a.slug)];
  return publishedPaths.map((path) => ({
    url: base + path,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/training" ? 0.9 : 0.6,
  }));
}
