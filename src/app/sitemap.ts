import type { MetadataRoute } from "next";

const SITE = "https://hallslandscape.co.uk";

// Keep this list in step with the folders in src/app.
// If you add a new page, add its address here too so Google finds it.
const pages: Array<{ path: string; priority: number }> = [
  { path: "/", priority: 1.0 },
  { path: "/services/resin-driveways", priority: 0.9 },
  { path: "/contact", priority: 0.9 },
  { path: "/areas", priority: 0.8 },
  { path: "/portfolio", priority: 0.8 },
  { path: "/services/landscaping", priority: 0.7 },
  { path: "/services/artificial-grass", priority: 0.7 },
  { path: "/services/fencing", priority: 0.7 },
  { path: "/services/fencing-decking", priority: 0.7 },
  { path: "/about", priority: 0.6 },
  { path: "/ideas", priority: 0.5 },
];

// Only the areas that actually have a page built for them.
// Adding a slug here without building the page would point Google at a 404.
const areas = [
  "windsor",
  "ascot",
  "sunningdale",
  "virginia-water",
  "eton",
  "bray",
  "englefield-green",
  "datchet",
  "holyport",
  "maidenhead",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    ...pages.map(({ path, priority }) => ({
      url: `${SITE}${path}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority,
    })),
    ...areas.map((slug) => ({
      url: `${SITE}/areas/${slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
