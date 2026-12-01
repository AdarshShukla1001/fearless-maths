import type { MetadataRoute } from "next";
import { site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  const url: string = site.url;
  return url ? { rules: { userAgent: "*", allow: "/" }, sitemap: `${url}/sitemap.xml` } : { rules: { userAgent: "*", disallow: "/" } };
}

export const dynamic = "force-static";
