/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export", // `npm run build` writes a ready-to-upload website to /out
  images: { unoptimized: true },
}
export default nextConfig
