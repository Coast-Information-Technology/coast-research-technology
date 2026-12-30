import type { Metadata } from "next";

// Preview links must point to the actual deployment's images, while existing
// canonical metadata continues to identify the intended production pages.
const origin =
  process.env.CRT_SOCIAL_ORIGIN ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.URL ||
  "https://coastresearchtechnology.com";

// Dynamic Next.js pages execute after the build, when Netlify's
// DEPLOY_PRIME_URL may be unavailable. Accept only CRT's known preview and
// production hosts; never reflect arbitrary request hosts into metadata.
export function socialOriginForRequest(...hosts: (string | null)[]): string {
  for (const header of hosts) {
    const host = header?.split(",")[0]?.trim().toLowerCase();
    if (host && (
      host === "coastresearchtechnology.com" ||
      host === "www.coastresearchtechnology.com" ||
      host === "crt-public.netlify.app" ||
      host === "crt-frontend-95.netlify.app" ||
      /^deploy-preview-\d+--crt-public\.netlify\.app$/.test(host)
    )) return `https://${host}`;
  }
  return origin;
}

export function withSocialPreview(
  metadata: Metadata,
  imageKey: string,
  imageTitle: string,
  pathname?: string,
  assetOrigin = origin,
): Metadata {
  const url = new URL(`/media/social/${imageKey}.png`, assetOrigin).href;
  const image = {
    url,
    width: 1200,
    height: 630,
    alt: `${imageTitle} | Coast Research Technology`,
    type: "image/png",
  };
  const title = metadata.openGraph?.title ?? (typeof metadata.title === "string" ? metadata.title : undefined);
  const description = metadata.openGraph?.description ?? metadata.description ?? undefined;
  return {
    ...metadata,
    openGraph: {
      siteName: "Coast Research Technology",
      locale: "en_NG",
      ...metadata.openGraph,
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...(pathname ? { url: new URL(pathname, assetOrigin).href } : {}),
      images: [image],
    },
    twitter: {
      ...metadata.twitter,
      card: "summary_large_image",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      images: [image],
    },
  };
}
