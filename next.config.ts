import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'http',
        hostname: 'localhost',
        port: '8080', // Optional, only if your localhost uses a specific port
      },
    ],
    // OR, if you prefer using domains (less secure, but simpler):
    // domains: ['localhost'],
  },
};

module.exports = nextConfig;
