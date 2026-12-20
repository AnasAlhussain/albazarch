import { writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const nextRequire = createRequire(require.resolve("next/package.json"));
const { loadEnvConfig } = nextRequire("@next/env");
loadEnvConfig(process.cwd(), false);
let origin;
try {
  const url = new URL(process.env.NEXT_PUBLIC_SITE_URL || "");
  if (url.protocol === "https:") origin = url.origin;
} catch {}
const paths = [
  "ar/",
  "ar/about/",
  "ar/projects/",
  "en/",
  "en/about/",
  "en/projects/",
  "alaaalhussain/",
];
const escape = (value) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const entries = origin
  ? paths
      .map((path) => `<url><loc>${escape(`${origin}/${path}`)}</loc></url>`)
      .join("\n")
  : "";
mkdirSync("public", { recursive: true });
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`,
);
writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\nDisallow: /api/\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : "# Set NEXT_PUBLIC_SITE_URL to enable the production sitemap.\n"}`,
);
console.log(
  origin
    ? `Generated SEO documents for ${origin}`
    : "SEO files ready. Absolute URLs intentionally omitted until a real public domain is configured.",
);
