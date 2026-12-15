import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['react-icons', '@once-ui-system/core'],
    webVitalsAttribution: ['CLS', 'LCP'],
    optimizeServerReact: true,
  },
  
  images: {
    formats: ['image/webp', 'image/avif'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  
  compress: true,
  
  async redirects() {
    return [
      { source: '/blog/seo_problemi_i_reshenia_2025', destination: '/blog/seo-problemi-i-reshenia-2025', permanent: true },
      // Old Cyrillic service URLs still shown by Google (GSC, Dec 2026)
      ...[
        ['/услуги/ключови-думи', '/seo-uslugi/keyword-research'],
        ['/услуги/линк-билдинг', '/seo-uslugi/link-building'],
        ['/услуги', '/seo-uslugi'],
      ].map(([from, to]) => ({ source: encodeURI(from), destination: to, permanent: true })),
    ];
  },
  
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          }
        ],
      },
      {
        source: '/api/(.*)',
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow'
          }
        ],
      },
      {
        source: '/static/(.*)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default withMDX(nextConfig);

