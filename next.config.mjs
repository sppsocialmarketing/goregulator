/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd()
  },
  images: {
    formats: ['image/webp']
  },
  async redirects() {
    return [
      { source: '/vape', destination: '/', permanent: true },
      { source: '/concentrates', destination: '/?collection=sugar-wax', permanent: true },
      { source: '/:legacy(live-resin|disposables|stores)', destination: '/', permanent: true }
    ];
  }
};

export default nextConfig;
