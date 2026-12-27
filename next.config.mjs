/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            new URL('https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/*'),
            new URL("https://www.claycraftindia.com/cdn/shop/files/*"),
            new URL("https://stickerfever.in/cdn/shop/files/*"),
            new URL("https://dummyimage.com/*")
        ],
    },
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    reactStrictMode: true,
};

export default nextConfig;
