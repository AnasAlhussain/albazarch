import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

test("SEO generator reads production environment files before creating sitemap and robots", () => {
  const root = mkdtempSync(join(tmpdir(), "albaz-seo-"));
  try {
    writeFileSync(
      join(root, ".env.production"),
      "NEXT_PUBLIC_SITE_URL=https://seo.example.test\n",
    );
    const env: NodeJS.ProcessEnv = { ...process.env, NODE_ENV: "production" };
    delete env.NEXT_PUBLIC_SITE_URL;
    delete env.__NEXT_PROCESSED_ENV;
    const script = fileURLToPath(
      new URL("../scripts/generate-seo.mjs", import.meta.url),
    );
    const result = spawnSync(process.execPath, [script], {
      cwd: root,
      env,
      encoding: "utf8",
    });
    assert.equal(result.status, 0, result.stderr);
    const xml = readFileSync(join(root, "public/sitemap.xml"), "utf8");
    const robots = readFileSync(join(root, "public/robots.txt"), "utf8");
    assert.equal((xml.match(/<loc>/g) || []).length, 7);
    assert.ok(xml.includes("https://seo.example.test/ar/about/"));
    assert.ok(xml.includes("https://seo.example.test/en/projects/"));
    assert.ok(xml.includes("https://seo.example.test/alaaalhussain/"));
    assert.ok(robots.includes("Sitemap: https://seo.example.test/sitemap.xml"));
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
