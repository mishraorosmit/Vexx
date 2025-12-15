/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true, // Use native SWC for minification (faster, standard)
    images: {
        unoptimized: true, // Safer for static exports or simple hosting
    },
    // Ensure no experimental flags are active
    experimental: {
        // Force disable any potential default experimental features
    },
    // Explicitly disable webpack cache to prevent corruption on Windows
    webpack: (config) => {
        config.cache = false;
        return config;
    },
};

module.exports = nextConfig;
