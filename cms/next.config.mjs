/** @type {import('next').NextConfig} */

/** @type {import('next').NextConfig} */
function defineNextConfig(config) {
    return config;
}


export default defineNextConfig({
    images: {
        remotePatterns: [
            {
                hostname: "localhost",
                port: "8002",
                protocol: "http"
            },
            {
                hostname: "images.unsplash.com",
                protocol: "https"
            },
            {
                hostname: "static-almahdi.gharin.co",
                protocol: "https"
            },

        ]
    },
    webpack(config) {
        config.module.rules.push({
            test: /\.svg$/,
            use: [{ loader: '@svgr/webpack', options: { icon: true } }]
        })
        return config;
    }
});

