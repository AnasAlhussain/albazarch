import test from "node:test";
import assert from "node:assert/strict";
import { profile } from "../src/lib/profile.ts";

test("Alaa bio profile uses the requested names and slug", () => {
  assert.equal(profile.slug, "alaaalhussain");
  assert.equal(profile.name, "الاء الحسين");
  assert.equal(profile.nameEn, "Alaa Alhussain");
});

test("Alaa bio profile uses the owner-supplied portrait", () => {
  assert.equal(profile.avatarUrl, "/manus-storage/public/alaa-alhussain-profile_01de6064.png");
});

test("only supplied contact destinations are active on the bio page", () => {
  assert.deepEqual(
    profile.socials.map(({ id }) => id),
    ["snapchat", "tiktok", "instagram", "email", "whatsapp"],
  );
  const links = Object.fromEntries(profile.socials.map(({ id, href }) => [id, href]));
  assert.equal(links.snapchat, "https://snapchat.com/t/p6tZ6vdh");
  assert.equal(links.tiktok, "https://www.tiktok.com/@alaa_alhussain1");
  assert.equal(
    links.instagram,
    "https://www.instagram.com/alaa_alhussain01?jplx=ZnhuNDBrZGhtY3Q3&utm_source=qr",
  );
  assert.equal(links.email, "mailto:alhussainalaa85@gmail.com");
  assert.equal(links.whatsapp, "https://wa.me/966568881984");
});
