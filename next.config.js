/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true, // React'ın sıkı modunu aktif hale getirir.
    swcMinify: true, 
    output: 'standalone',
    typescript: {
        ignoreBuildErrors: true,
    },
};
  
module.exports = nextConfig;
  