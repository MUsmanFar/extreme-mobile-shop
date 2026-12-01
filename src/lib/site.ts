import type { Metadata } from "next";
import { business, presentationMode } from "@/data/business";

const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const url = configured ? new URL(configured) : undefined;
export const origin = url?.protocol === "https:" && !url.username && !url.password
  && !/^(localhost|127\.|\[::1\])/.test(url.hostname)
  ? url.origin : undefined;

export function siteUrl(path: string) {
  return origin ? origin + path : undefined;
}
export const indexable =
  !presentationMode &&
  Boolean(origin) &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const siteDescription =
  "Step inside the Extreme Mobiles showroom in Lahore. Explore devices, compare options and prepare a retail or wholesale enquiry.";

// The deployment host is safe for fetching media. Canonicals and indexing
// still depend on the explicitly configured official origin above.
const vercelMediaHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
const shareOrigin = origin || (vercelMediaHost ? `https://${vercelMediaHost}` : undefined);
const shareImagePath = "/images/extreme-mobiles-share.jpg";
const shareImage = shareOrigin ? {
  url: new URL(shareImagePath, shareOrigin),
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Extreme Mobiles logo beside a close-up of smartphone cameras",
} : undefined;

export function pageMeta(
  title: string,
  path: string,
  description = siteDescription,
): Metadata {
  const brandedTitle = title.includes(business.name) ? title : title + " | " + business.name;
  return {
    title: { absolute: brandedTitle },
    description,
    alternates: origin ? { canonical: siteUrl(path) } : undefined,
    openGraph: {
      type: "website",
      siteName: business.name,
      title: brandedTitle,
      description,
      url: siteUrl(path),
      images: shareImage ? [shareImage] : undefined,
    },
    twitter: shareImage ? {
      card: "summary_large_image",
      title: brandedTitle,
      description,
      images: [{ url: shareImage.url, alt: shareImage.alt }],
    } : undefined,
  };
}
export function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
