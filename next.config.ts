import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json in the user's home folder makes Next infer that
  // folder as the workspace root (slow compiles, wide file watching). Pin it here.
  turbopack: {
    root: __dirname,
  },
  images: {
  remotePatterns: [
    {
      protocol: "https",
      hostname: "i.ytimg.com",
    },
  ],
},
};

export default nextConfig;
