/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "nextjs.org",
      },
      {
        protocol: "https",
        hostname: "pics.avs.io",
      },
    ],
    unoptimized: true,
  },
  trailingSlash: true,
  experimental: {
    // Limit workers for shared-hosting environments (CloudLinux process limits)
    workerThreads: false,
    cpus: 1,
  },
};

export default nextConfig;
