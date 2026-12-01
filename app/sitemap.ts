import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const url: string = site.url;
  return url ? ["", "/gap-check", "/privacy"].map((p) => ({ url: `${url}${p}` })) : [];
}

export const dynamic = "force-static";
