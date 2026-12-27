import type { NextConfig } from "next";

// The old category pages are now doors on the home page.
const DOOR_FOR: Record<string, string> = {
  flagship: 'engineering',
  'ai-ml': 'research',
  systems: 'engineering',
  'product-studies': 'product',
  research: 'research',
  experience: 'founders-office',
};

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  async redirects() {
    return Object.entries(DOOR_FOR).map(([slug, door]) => ({
      source: `/${slug}`,
      destination: `/#${door}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
