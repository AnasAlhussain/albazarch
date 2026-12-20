import test from "node:test";
import assert from "node:assert/strict";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  WHATSAPP_NUMBER,
} from "../src/lib/whatsapp.ts";
import { content } from "../src/lib/content.ts";

const fields = {
  name: "  عميل تجريبي  ",
  email: "  test@example.test ",
  type: "سكني",
  message: "أرغب في مناقشة مشروع سكني.\nالمساحة: 400م² & المدخل #1 + فناء خاص؟",
};

test("WhatsApp uses the exact owner-provided international number without 00 or +", () => {
  assert.equal(WHATSAPP_NUMBER, "966568881984");
  assert.equal(buildWhatsAppUrl(), "https://wa.me/966568881984");
});

test("Arabic inquiry includes all submitted fields and localized labels", () => {
  const message = buildWhatsAppMessage(fields, content.ar);
  assert.ok(message.includes("الاسم: عميل تجريبي"));
  assert.ok(message.includes("البريد الإلكتروني: test@example.test"));
  assert.ok(message.includes("نوع المشروع: سكني"));
  assert.ok(message.includes(fields.message));
});

test("English inquiry uses English field labels", () => {
  const message = buildWhatsAppMessage(
    { ...fields, name: "Test visitor", type: "Residential" },
    content.en,
  );
  assert.ok(message.includes("Name: Test visitor"));
  assert.ok(message.includes("Project type: Residential"));
});

test("WhatsApp URL round-trips Arabic, newlines and reserved characters without changing recipient", () => {
  const message = buildWhatsAppMessage(fields, content.ar);
  const url = new URL(buildWhatsAppUrl(message));
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/966568881984");
  assert.equal(url.searchParams.get("text"), message);
  assert.equal([...url.searchParams.keys()].length, 1);
  assert.equal(url.hash, "");
});

test("The contact interface describes user-confirmed sending, not automatic delivery", () => {
  assert.match(content.ar.formNote, /إرسال.*داخل واتساب/);
  assert.match(content.en.formNote, /Send.*inside WhatsApp/);
  assert.match(content.ar.whatsappReady, /لم تُرسل/);
  assert.match(content.en.whatsappReady, /not been sent/);
});
