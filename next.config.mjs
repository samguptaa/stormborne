/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static site — emits an /out directory we can drop straight onto
  // Cloudflare Pages, Netlify, S3, or any CDN. Switch this off (or remove
  // the line) if you ever add server components, API routes, or ISR.
  output: 'export',
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    // next/image's runtime optimizer needs a Node server. With output: 'export'
    // there is no server, so we fall back to plain <img> behaviour.
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' }
    ]
  }
};

export default nextConfig;
