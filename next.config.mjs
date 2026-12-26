/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    images: {
        remotePatterns: [new URL('https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/*')],
    },
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    reactStrictMode: true,
};

export default nextConfig;
