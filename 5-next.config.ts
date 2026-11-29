import type { NextConfig } from 'next'

const calHost = (() => {
  try {
    const url = new URL(process.env.NEXT_PUBLIC_CAL_BOOKING_URL || '')
    return url.protocol === 'https:' ? url.origin : ''
  } catch {
    return ''
  }
})()

const nextConfig: NextConfig = {
  agentRules: false,
  poweredByHeader: false,
  experimental: {
    // Restored compiler caches served stale CSS after a production rebuild
    turbopackFileSystemCacheForBuild: false,
  },
  async redirects() {
    return [
      { source: '/:locale(en|id)/contact', destination: '/:locale/consultation', permanent: true },
      {
        source: '/:locale(en|id)/services/custom-software-development',
        destination: '/:locale/services/business-systems',
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline'" +
              (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '') +
              "; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src " + (calHost || "'none'") + "; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'",
          },
        ],
      },
    ]
  },
}

export default nextConfig
