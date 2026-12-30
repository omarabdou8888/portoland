/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // The certificate PDF route reads its fonts and logo from disk at runtime.
    outputFileTracingIncludes: {
      "/api/certificates": ["./public/fonts/**/*", "./public/logo.png"],
    },
  },
};

export default nextConfig;
