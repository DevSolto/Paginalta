/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Astronaut PNGs are static decorative assets served from /public.
  // They are already optimized; allow modern formats via the image pipeline.
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
