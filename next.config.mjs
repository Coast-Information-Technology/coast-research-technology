// next.config.mjs
/** @type {import('next').NextConfig} */
// Freeze the public asset origin at build time for both static and dynamic routes.
const deployment = process.env.DEPLOY_PRIME_URL || process.env.URL || "";
const preview = /^https:\/\/(?:[a-z0-9-]+--)?crt-public\.netlify\.app\/?$/i.test(deployment);
const nextConfig = {
  env: {
    CRT_MEDIA_ORIGIN: preview ? new URL(deployment).origin :
      process.env.NETLIFY && !process.env.URL ? "https://crt-public.netlify.app" : "https://coastresearchtechnology.com",
  },
  async redirects() {
    return [
      { source: '/services/:path*', destination: '/systems-engineering', permanent: true },
      { source: '/trainings/:path*', destination: '/training', permanent: true },
      { source: '/career', destination: '/contact', permanent: false },
      { source: '/coast-craft', destination: '/contact', permanent: false },
      { source: '/projects/crt-web-application', destination: '/projects/coast-infrastructure-systems', permanent: true },
      { source: '/about-us/our-mission', destination: '/about', permanent: true },
      { source: '/about-us/our-vision', destination: '/about', permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
        pathname: '/v0/b/coast-craft.appspot.com/**',
      },
      {
        protocol: 'https',
        hostname: 'randomuser.me',
      },
    ],
  },
};

export default nextConfig;
