import type { Metadata } from "next";

const configured =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);

export const siteUrl = configured ? new URL(configured).origin : null;

const SITE_NAME = "IFTECH Solusindo";

export function pageMetadata(
  path: string,
  title: string,
  description?: string | null,
): Metadata {
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "id_ID",
      title,
      description: description ?? undefined,
      url: path,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image" },
  };
}
