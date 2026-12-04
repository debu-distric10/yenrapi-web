import type { NextConfig } from "next";

// Situs statis (tanpa server) untuk GitHub Pages di yenrapi.rapikita.com.
// BASE_PATH kosong (domain sendiri); hanya diisi bila situs dipasang di
// sub-folder, mis. "/yenrapi-web" seperti sebelum 5 Des 2026.
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.BASE_PATH ?? "",
  env: { BASE_PATH: process.env.BASE_PATH ?? "" },
  // /privasi -> out/privasi.html, jadi alamat lama .../privasi.html tetap.
  trailingSlash: false,
  images: { unoptimized: true },
};

export default nextConfig;
