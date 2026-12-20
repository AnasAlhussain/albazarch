import assert from "node:assert/strict";
const origin = process.env.CHECK_ORIGIN || "http://127.0.0.1:3000";
const routes = [
  "/",
  "/ar/",
  "/ar/about/",
  "/ar/projects/",
  "/en/",
  "/en/about/",
  "/en/projects/",
  "/alaaalhussain/",
];
const titles = new Set();
for (const path of routes) {
  const response = await fetch(origin + path);
  const html = await response.text();
  assert.equal(response.status, 200, `${path}: status`);
  const lang = path.startsWith("/en") ? "en" : "ar";
  assert.match(
    html,
    new RegExp(`<html[^>]*lang="${lang}"`),
    `${path}: initial HTML language`,
  );
  assert.match(
    html,
    new RegExp(`<html[^>]*dir="${lang === "ar" ? "rtl" : "ltr"}"`),
    `${path}: initial HTML direction`,
  );
  assert.ok(html.includes("<h1"), `${path}: server-rendered heading`);
  assert.match(
    html,
    /<meta name="description" content="[^"]+"/,
    `${path}: description`,
  );
  assert.match(html, /property="og:title"/, `${path}: Open Graph metadata`);
  assert.match(html, /name="twitter:card"/, `${path}: Twitter card`);
  assert.match(html, /application\/ld\+json/, `${path}: structured data`);
  if (path === "/alaaalhussain/") {
    const bioStart = html.indexOf('<main class="bio-page"');
    const bioEnd = html.indexOf("</main>", bioStart);
    assert.ok(bioStart >= 0 && bioEnd > bioStart, "bio: rendered main element");
    const bioHtml = html.slice(bioStart, bioEnd);
    assert.match(html, /"@type":"Person"/, "bio: structured profile metadata");
    assert.match(html, /الاء الحسين/);
    assert.match(html, /Alaa Alhussain/);
    assert.equal(
      (bioHtml.match(/<a class="bio-link-card"/g) || []).length,
      5,
      "bio: five visibly active provided destinations",
    );
    assert.ok(!bioHtml.includes("bio-link-card-pending"), "bio must not show unprovided platforms as placeholders");
    for (const destination of [
      "https://snapchat.com/t/p6tZ6vdh",
      "https://www.tiktok.com/@alaa_alhussain1",
      "https://www.instagram.com/alaa_alhussain01",
      "mailto:alhussainalaa85@gmail.com",
      "https://wa.me/966568881984",
    ]) {
      assert.ok(bioHtml.includes(`href="${destination}`), `bio: destination ${destination}`);
    }
    assert.match(
      bioHtml,
      /<img[^>]*alt="الصورة الشخصية لـ الاء الحسين"[^>]*src="\/manus-storage\/public\/alaa-alhussain-profile_01de6064\.png"/,
      "bio: supplied portrait renders in the avatar",
    );
    assert.ok(!bioHtml.includes("الصورة قريبًا"), "bio: portrait placeholder is removed");
  }
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  assert.ok(title, `${path}: title`);
  if (path !== "/") {
    assert.ok(!titles.has(title), `${path}: unique title`);
    titles.add(title);
  }
  console.log(`PASS ${path}: ${lang}, server-rendered content and metadata`);
}
const manifest = await fetch(origin + "/manus-routes.json");
assert.equal(manifest.status, 200);
assert.equal((await manifest.json()).routes.length, routes.length);
for (const path of ["/robots.txt", "/sitemap.xml"]) {
  const res = await fetch(origin + path);
  assert.equal(res.status, 200);
  console.log(`PASS ${path}`);
}
const missing = await fetch(origin + "/en/not-a-real-page/");
assert.equal(missing.status, 404, "Unknown page must return a real 404");
console.log("PASS missing route: HTTP 404");
console.log("All raw-response checks passed.");
