// Static export so the site can be hosted on GitHub Pages.
// BASE_PATH is set by the GitHub Actions workflow (e.g. "/ahnaf-portfolio").
// Leave it empty for a user site (researchteamlv26.github.io) or local dev.
const basePath = process.env.BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
