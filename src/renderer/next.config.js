/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  distDir: 'out',
  devIndicators: {
    buildActivity: false,
  },
  assetPrefix: './',
};
module.exports = nextConfig;