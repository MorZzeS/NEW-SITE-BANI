/** @type {import('next').NextConfig} */
const siteMode = process.env.SITE_MODE === 'test' ? 'test' : 'production'
const basePath = siteMode === 'test' ? '/NEW-SITE-BANI' : ''

const nextConfig = {
  output: 'export',
  distDir: 'dist',
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  env: { NEXT_PUBLIC_SITE_MODE: siteMode },
  images: {
    unoptimized: true,
    formats: ['image/webp', 'image/avif'],
  },
  experimental: {
    optimizePackageImports: ['lucide-react'],
  },
}

module.exports = nextConfig
