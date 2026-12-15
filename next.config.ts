import type { NextConfig } from "next";

// Old pages from the previous site now point to the matching part of the new landing page,
// so existing links and search results keep working.
const oldPages: Record<string, string> = {
  about: "/#about",
  services: "/#services",
  projects: "/#projects",
  quote: "/#contact",
  contact: "/#contact",
  thanks: "/#contact",
  "service-carpentry": "/#services",
  "service-roofing": "/#services",
  "service-painting": "/#services",
  "service-bathroom": "/#services",
  "service-paving": "/#services",
  "service-maintenance": "/#services",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      ...Object.entries(oldPages).flatMap(([page, destination]) => [
        { source: `/${page}`, destination, permanent: true },
        { source: `/${page}.html`, destination, permanent: true },
      ]),
    ];
  },
};

export default nextConfig;
