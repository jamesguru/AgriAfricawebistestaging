/** @type {import('next').NextConfig} */
const isProd = process.env.NODE_ENV === 'production'

const nextConfig = {
    distDir: 'build',
    // reactStrictMode: true,
    eslint: {
        ignoreDuringBuilds: true,
    }
}

module.exports = nextConfig
