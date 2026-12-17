import type { MetadataRoute } from "next";
import { SITE_URL, TREATMENTS } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/treatments", ...TREATMENTS.map((t) => `/treatments/${t.slug}`), "/quiz", "/booking", "/noa", "/shop", "/contact", "/accessibility", "/privacy", "/terms"];
  return pages.map((p) => ({ url: `${SITE_URL}${p}/`, changeFrequency: "monthly" as const, priority: p ? 0.7 : 1 }));
}
