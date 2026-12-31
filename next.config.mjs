// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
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
