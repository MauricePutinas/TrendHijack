import { fileURLToPath } from "node:url";
import path from "node:path";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Eindeutigen Workspace-Root setzen (verhindert die "multiple lockfiles"-Warnung,
  // falls weitere package-lock.json-Dateien in übergeordneten Ordnern liegen).
  outputFileTracingRoot: projectRoot,
  eslint: {
    // Lint wird separat ausgefuehrt; blockiert nicht den Production-Build des MVP.
    ignoreDuringBuilds: true,
  },
  // Prisma Client laeuft ausschliesslich serverseitig (Next 15: top-level Key).
  serverExternalPackages: ["@prisma/client", "prisma"],
};

export default nextConfig;
