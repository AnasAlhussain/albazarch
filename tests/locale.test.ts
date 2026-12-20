import test from "node:test";
import assert from "node:assert/strict";
import { isLocale, languageHref, images, siteOrigin } from "../src/lib/site.ts";
import { content } from "../src/lib/content.ts";

test("only supported locales are accepted", () => {
  assert.equal(isLocale("ar"), true);
  assert.equal(isLocale("en"), true);
  for (const value of ["", "fr", "ar-SA", "../en", "english"])
    assert.equal(isLocale(value), false);
});
test("language switching preserves the current page", () => {
  assert.equal(languageHref("/ar/", "en"), "/en/");
  assert.equal(languageHref("/en/about/", "ar"), "/ar/about/");
  assert.equal(languageHref("/ar/projects/", "en"), "/en/projects/");
  assert.equal(
    languageHref("/ar/projects/?category=commercial", "en"),
    "/en/projects/?category=commercial",
  );
  assert.equal(languageHref("/archive", "en"), "/archive");
});
test("all bilingual content is present and nonempty", () => {
  assert.deepEqual(
    Object.keys(content.ar).sort(),
    Object.keys(content.en).sort(),
  );
  for (const locale of ["ar", "en"] as const)
    for (const text of Object.values(content[locale]))
      assert.ok(text.trim().length > 0);
});
test("WhatsApp contact does not falsely claim delivery", () => {
  assert.match(content.en.whatsappReady, /not been sent/);
  assert.match(content.ar.whatsappReady, /لم تُرسل/);
  assert.match(content.en.formNote, /not sent automatically/);
});
test("architectural concept assets use durable managed storage paths", () => {
  for (const image of Object.values(images))
    assert.ok(image.startsWith("/manus-storage/public/"));
});
test("no domain is invented when configuration is absent", () => {
  if (!process.env.NEXT_PUBLIC_SITE_URL) assert.equal(siteOrigin, undefined);
});
