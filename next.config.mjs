/** @type {import('next').NextConfig} */
const nextConfig = {
  // Hasil build berupa HTML statis di folder `out/` — bisa dihosting di mana saja, tanpa server Node.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
