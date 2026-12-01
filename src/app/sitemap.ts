import type { MetadataRoute } from "next";
import { origin } from "@/lib/site";
import { articles } from "@/data/editorial";
import { catalogueForMode } from "@/data/devices";
import { presentationMode } from "@/data/business";
export default function sitemap(): MetadataRoute.Sitemap {
  if (!origin) return [];
  return [
    "/",
    "/mobiles",
    "/compare",
    "/wholesale",
    "/about",
    "/locations",
    "/blog",
    "/contact",
    ...articles.map((a) => "/blog/" + a.slug),
    ...catalogueForMode(presentationMode).map((d) => "/mobiles/" + d.slug),
  ].map((path) => ({ url: origin + path }));
}
