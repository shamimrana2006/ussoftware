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

const isVercel = Boolean(process.env.VERCEL);

const nextConfig: NextConfig = {
  distDir: isVercel ? ".next" : "build-test",
  experimental: {
    cpus: 2,
    webpackMemoryOptimizations: true,
  },
  ...(isVercel
    ? {}
    : {
        turbopack: {
          root: resolve(process.cwd(), ".."),
        },
      }),
};

export default nextConfig;