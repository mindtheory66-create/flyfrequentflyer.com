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
};

export default nextConfig;
