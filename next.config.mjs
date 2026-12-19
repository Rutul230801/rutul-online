/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export — deployed to GitHub Pages on the custom domain rutul.online
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
