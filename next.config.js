/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // `next export` refuses the default loader. every image is `unoptimized`, so no loader ever runs
  images: { loader: "custom" },
}

module.exports = nextConfig
