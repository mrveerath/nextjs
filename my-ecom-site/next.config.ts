/** @type {import('next').NextConfig} */
import dotenv from "dotenv";

// Load environment variables from .env file
dotenv.config();

const nextConfig = {
  /* config options here */
  experimental: {
    // Add any experimental features you need here
  },
  images: {
    // Allow images from any remote source
    remotePatterns: [
      {
        protocol: "https", // Allow HTTPS (you can add "http" too if needed)
        hostname: "**", // Wildcard to match any hostname
        port: "", // Leave empty to match any port
        pathname: "/**", // Wildcard to match any path
      },
      {
        protocol: "http", // Allow HTTP (optional, for less secure sources)
        hostname: "**",
        port: "",
        pathname: "/**",
      },
    ],
    // Optionally disable image optimization if you don't need it
    // unoptimized: true, // Uncomment this if you want to skip optimization entirely
    // Specify supported image formats (Next.js supports these by default, but you can extend if needed)
    formats: ["image/webp", "image/avif"], // Optional: Adds modern formats, defaults include PNG/JPEG
  },
};

export default nextConfig;