/** @type {import('next').NextConfig} */
const nextConfig = {
    /* config options here */
    images: {
        remotePatterns: [
            new URL('https://prod-img.thesouledstore.com/public/theSoul/uploads/catalog/product/*'),
            new URL("https://www.claycraftindia.com/cdn/shop/files/*"),
            new URL("https://stickerfever.in/cdn/shop/files/*"),
            new URL("https://dummyimage.com/*"),
            new URL("https://www.feralclo.com/cdn/shop/files/*"),
            new URL("https://merchshop.in/wp-content/uploads/*/*/*"),
            new URL("https://ih1.redbubble.net/*/*"),
            new URL("https://global.lttstore.com/cdn/shop/files/*")
        ],
    },
    agentRules: false,
    experimental: {
        agentUpgrade: false,
    },
    reactStrictMode: true,
};

export default nextConfig;
