/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Allow images from Supabase + Unsplash + Placeholder + ImageKit
    domains: [
      "wjnekeaplxcaelhshnuh.supabase.co",
      "images.unsplash.com",
      "placehold.co",
      "ik.imagekit.io", // ImageKit default domain
      // Add your Supabase project domain here
      // Example: 'your-project-id.supabase.co'
    ],
    // Remote patterns to allow any external https images if needed
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      // Allow all Supabase storage domains
      {
        protocol: "https",
        hostname: "*.supabase.co",
      },
      // Allow ImageKit custom domains
      {
        protocol: "https",
        hostname: "*.imagekit.io",
      },
    ],
    // Cache optimized images for 1 hour to reduce repeated transformations
    minimumCacheTTL: 3600,
  },
};

export default nextConfig;
