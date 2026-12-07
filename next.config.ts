// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;

// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
// };

// export default nextConfig;


// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   experimental: {
//     cpus: 2,
//   },
// };

// export default nextConfig;


import { resolve } from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: "build-test",
  experimental: {
    cpus: 2,
    webpackMemoryOptimizations: true,
  },
  turbopack: {
    root: resolve(process.cwd(), ".."),
  },
};

export default nextConfig;