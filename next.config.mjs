/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  eslint: {
    // Lint wird separat ausgefuehrt; blockiert nicht den Production-Build des MVP.
    ignoreDuringBuilds: true,
  },
  // Prisma Client laeuft ausschliesslich serverseitig (Next 15: top-level Key).
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
