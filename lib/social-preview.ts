import type { Metadata } from "next";

// Preview links must point to the actual deployment's images, while existing
// canonical metadata continues to identify the intended production pages.
const origin =
  process.env.CRT_SOCIAL_ORIGIN ||
  process.env.DEPLOY_PRIME_URL ||
  process.env.URL ||
  "https://coastresearchtechnology.com";

export function withSocialPreview(
  metadata: Metadata,
  imageKey: string,
  imageTitle: string,
  pathname?: string,
): Metadata {
  const url = new URL(`/media/social/${imageKey}.png`, origin).href;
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
      ...(pathname ? { url: new URL(pathname, origin).href } : {}),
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
