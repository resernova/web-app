import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ensure Next.js looks for pages and app directories in the src folder
  pageExtensions: ['tsx', 'ts', 'jsx', 'js'],
  // Enable React Strict Mode
  reactStrictMode: true,
  // Configure the base path if needed
  basePath: '',
  // Configure the source directory
  dir: './src',
  // Configure the output directory
  distDir: '.next',
  // Enable TypeScript type checking during build
  typescript: {
    ignoreBuildErrors: false,
  },
  // Enable ESLint during build
  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
