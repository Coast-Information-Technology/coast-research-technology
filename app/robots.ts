import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/dashboard", "/account", "/api"] }],
    sitemap: ["https://coastresearchtechnology.com/sitemap.xml", "https://coastresearchtechnology.com/video-sitemap.xml"],
    host: "https://coastresearchtechnology.com",
  };
}
