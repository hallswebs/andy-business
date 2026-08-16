import type { MetadataRoute } from "next";

const SITE = "https://www.hallslc.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // The AI photo tool endpoint — nothing for a search engine to index.
      disallow: "/api/",
    },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
