import type { Metadata } from "next";
import { business, presentationMode } from "@/data/business";

const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL;
const deploymentOrigin =
  process.env.VERCEL_URL && "https://" + process.env.VERCEL_URL;
export const origin = new URL(
  configuredOrigin || deploymentOrigin || "http://localhost:3000",
).origin;
export const indexable =
  !presentationMode &&
  Boolean(configuredOrigin) &&
  process.env.NEXT_PUBLIC_ALLOW_INDEXING === "true";
export const siteDescription =
  "Step inside the Extreme Mobiles showroom in Lahore. Explore devices, compare options and prepare a retail or wholesale enquiry.";
export function pageMeta(
  title: string,
  path: string,
  description = siteDescription,
): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: business.name,
      title,
      description,
      url: path,
      images: [
        {
          url: "/images/showroom.webp",
          alt: "Inside Extreme Mobiles in Lahore",
        },
      ],
    },
  };
}
export function jsonLd(value: object) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}
