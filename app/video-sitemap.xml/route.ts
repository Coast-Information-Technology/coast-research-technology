import { origin, videos, watchPath } from "@/lib/videos";

export const dynamic = "force-static";

function escapeXml(value: string) {
  return value.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");
}

export function GET() {
  const entries = videos.map(v => `  <url>
    <loc>${escapeXml(origin + watchPath(v))}</loc>
    <video:video>
      <video:thumbnail_loc>${escapeXml(origin + v.poster)}</video:thumbnail_loc>
      <video:title>${escapeXml(v.name)}</video:title>
      <video:description>${escapeXml(v.description)}</video:description>
      <video:content_loc>${escapeXml(origin + v.src)}</video:content_loc>
      <video:duration>${v.seconds}</video:duration>
      <video:publication_date>${escapeXml(v.published)}</video:publication_date>
    </video:video>
  </url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${entries}
</urlset>`, {headers:{"Content-Type":"application/xml; charset=utf-8"}});
}