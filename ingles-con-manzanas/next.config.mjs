/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  output: process.env.NEXT_STATIC_EXPORT === "1" ? "export" : undefined,
  trailingSlash: true
};

export default nextConfig;
