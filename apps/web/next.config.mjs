/** @type {import('next').NextConfig} */
const nextConfig = {
  // the shared package ships TypeScript source, so Next must compile it
  transpilePackages: ['@bachat/shared'],
};

export default nextConfig;