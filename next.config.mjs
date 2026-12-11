/** @type {import('next').NextConfig} */
const nextConfig = {
    images: { formats: ['image/avif', 'image/webp'] },
  serverExternalPackages: ['torosdk']
};

export default nextConfig;