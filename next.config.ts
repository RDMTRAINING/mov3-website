import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source:
          "/news/rugby-sevens-modello-di-prestazione-parte-1-sequenze-di-gioco",
        destination:
          "/academy/ricerca/rugby-sevens-modello-di-prestazione-parte-1-sequenze-di-gioco",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
