/** @type {import('next').NextConfig} */
const nextConfig = {
  // transformers.js ships native/wasm assets that webpack should not try to
  // bundle. Keep it external so the embedding model loads as a plain node module.
  experimental: {
    serverComponentsExternalPackages: ["@xenova/transformers"],
  },
};

export default nextConfig;
