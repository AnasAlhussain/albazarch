"""Exercise the real contact UI while intercepting the external WhatsApp handoff."""
import atexit
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright, expect

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

server = ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=str(Path(__file__).resolve().parents[1] / "out")))
Thread(target=server.serve_forever, daemon=True).start()
atexit.register(server.shutdown)
origin = f"http://127.0.0.1:{server.server_address[1]}"

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/chromium", args=["--no-sandbox"])
    for lang, path, width in [("ar", "/ar/", 1440), ("en", "/en/projects/", 390), ("ar", "/ar/about/", 390)]:
        page = browser.new_page(viewport={"width": width, "height": 900})
        page.add_init_script("""window.__whatsappOpens = [];
          window.open = (url, target, features) => {
            window.__whatsappOpens.push({url, target, features});
            return null;
          };""")
        page.goto(origin + path, wait_until="domcontentloaded")
        page.wait_for_load_state("networkidle")
        is_ar = lang == "ar"
        if width > 650:
            page.get_by_role("button", name="تواصل معنا" if is_ar else "Get in touch", exact=True).first.click()
        else:
            page.get_by_role("button", name="تواصل عبر واتساب" if is_ar else "Contact us on WhatsApp", exact=True).click()
        dialog = page.get_by_role("dialog")
        expect(dialog).to_be_visible()
        expect(dialog).to_contain_text("+966 56 888 1984")
        submit = dialog.get_by_role("button", name="متابعة عبر واتساب" if is_ar else "Continue to WhatsApp", exact=True)
        submit.click()
        assert page.evaluate("window.__whatsappOpens.length") == 0, "Invalid form must not open WhatsApp"
        name = dialog.get_by_label("الاسم" if is_ar else "Name", exact=True)
        email = dialog.get_by_label("البريد الإلكتروني" if is_ar else "Email", exact=True)
        project = dialog.get_by_role("combobox")
        message = dialog.get_by_role("textbox", name="تفاصيل المشروع" if is_ar else "Project details", exact=True)
        name.fill("عميل تجريبي" if is_ar else "Test visitor")
        email.fill("test@example.test")
        project.select_option(label="تجاري" if is_ar else "Commercial")
        message.fill("تفاصيل مشروع تجريبي & فناء #1 + مساحة خاصة؟")
        submit.click()
        expect(dialog.locator(".draft-ready")).to_be_visible()
        calls = page.evaluate("window.__whatsappOpens")
        assert len(calls) == 1
        destination = urlparse(calls[0]["url"])
        assert destination.netloc == "wa.me"
        assert destination.path == "/966568881984"
        prepared = parse_qs(destination.query)["text"][0]
        assert "test@example.test" in prepared
        assert "تفاصيل مشروع تجريبي & فناء #1 + مساحة خاصة؟" in prepared
        assert ("نوع المشروع: تجاري" if is_ar else "Project type: Commercial") in prepared
        fallback = dialog.get_by_role("link", name="فتح واتساب" if is_ar else "Open WhatsApp", exact=True)
        expect(fallback).to_have_attribute("href", calls[0]["url"])
        expect(fallback).to_have_attribute("target", "_blank")
        expect(dialog.get_by_role("status")).to_contain_text("لم تُرسل" if is_ar else "not been sent")
        dialog.get_by_role("button", name="تعديل التفاصيل" if is_ar else "Edit details", exact=True).click()
        expect(name).to_have_value("عميل تجريبي" if is_ar else "Test visitor")
        expect(email).to_have_value("test@example.test")
        expect(project).to_have_value("تجاري" if is_ar else "Commercial")
        expect(message).to_have_value("تفاصيل مشروع تجريبي & فناء #1 + مساحة خاصة؟")
        name.fill("عميل بعد التعديل" if is_ar else "Edited visitor")
        dialog.get_by_role("button", name="متابعة عبر واتساب" if is_ar else "Continue to WhatsApp", exact=True).click()
        edited = page.evaluate("window.__whatsappOpens.at(-1).url")
        assert ("عميل بعد التعديل" if is_ar else "Edited visitor") in parse_qs(urlparse(edited).query)["text"][0]
        print(f"PASS {path} ({width}px): validation, correct recipient, encoded message, fallback, retained edits")
        page.close()
    browser.close()
print("All contact interaction checks passed. No WhatsApp page was opened and no messages were sent.")
