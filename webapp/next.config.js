/** @type {import('next').NextConfig} */
const nextConfig = {

    // experimental: {
    //     turbo: {
    //         loaders: {
    //             '.svg': [{ loader: '@svgr/webpack', options: { icon: true } }]
    //         }
    //     }
    // },
    webpack(config) {
        config.module.rules.push({
            test: /\.svg$/,
            use: [{ loader: '@svgr/webpack', options: { icon: true } }]
        })
        return config;
    },
    images: {
        remotePatterns: [
            {
                hostname: "static-almahdi.gharin.co",
                protocol: "https"
            },
            {
                hostname: "localhost",
                port: "8002",
                protocol: "http"
            }
        ]
    },
}

module.exports = nextConfig
