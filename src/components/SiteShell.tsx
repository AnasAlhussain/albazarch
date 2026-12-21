"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import {
  ArrowUpLeft,
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  X,
  Menu,
  Globe2,
  MessageCircle,
  Copy,
  Check,
  Plus,
} from "lucide-react";
import { content } from "@/lib/content";
import { languageHref, type Locale } from "@/lib/site";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  WHATSAPP_DISPLAY_NUMBER,
} from "@/lib/whatsapp";

const ContactContext = createContext<() => void>(() => {});
export function DirectionArrow({
  lang,
  diagonal = false,
  size = 20,
}: {
  lang: Locale;
  diagonal?: boolean;
  size?: number;
}) {
  const Icon = diagonal
    ? lang === "ar"
      ? ArrowUpLeft
      : ArrowUpRight
    : lang === "ar"
      ? ArrowLeft
      : ArrowRight;
  return <Icon size={size} strokeWidth={1.5} aria-hidden="true" />;
}
export function ContactButton({
  lang,
  children,
  className = "button button-dark",
}: {
  lang: Locale;
  children?: React.ReactNode;
  className?: string;
}) {
  const open = useContext(ContactContext);
  return (
    <button className={className} onClick={open}>
      {children || content[lang].contact}
      <DirectionArrow lang={lang} diagonal />
    </button>
  );
}
export function Brand({
  lang,
  light = false,
}: {
  lang: Locale;
  light?: boolean;
}) {
  return (
    <Link
      href={`/${lang}/`}
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label={content[lang].brand}
    >
      <svg
        className="brand-mark"
        width="39"
        height="46"
        viewBox="0 0 39 46"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M2 43V17L19.5 3 37 17v26M9 43V21L19.5 12 30 21v22M16 43V26l3.5-3 3.5 3v17"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path d="M1 43h37" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <span>
        <strong>{lang === "ar" ? "الباز العربي" : "ALBAZ ALARABI"}</strong>
        <small lang="en">ARCHITECTURE & CONSTRUCTION</small>
      </span>
    </Link>
  );
}
export function SiteShell({
  lang,
  children,
}: {
  lang: Locale;
  children: React.ReactNode;
}) {
  const c = content[lang];
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState("");
  const [fields, setFields] = useState({
    name: "",
    email: "",
    type: c.residentialOption as string,
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const openContact = () => {
    setMenuOpen(false);
    dialog.current?.showModal();
  };
  const closeContact = () => dialog.current?.close();
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  }, [lang]);
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);
  const nav = [
    { href: `/${lang}/`, label: c.navHome },
    { href: `/${lang}/about/`, label: c.navAbout },
    {
      href: `/${lang}/projects/`,
      label: lang === "ar" ? "المشاريع والخدمات" : "Projects & Services",
    },
  ];
  const otherLang = lang === "ar" ? "en" : "ar";
  const switchHref =
    pathname === "/" ? "/en/" : languageHref(pathname, otherLang);
  function openWhatsApp(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const inquiry = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      type: String(data.get("type") || ""),
      message: String(data.get("message") || ""),
    };
    const message = buildWhatsAppMessage(inquiry, c);
    setFields(inquiry);
    setDraft(message);
    setCopied(false);
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  }
  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <ContactContext.Provider value={openContact}>
      <div
        dir={lang === "ar" ? "rtl" : "ltr"}
        lang={lang}
        className={`site locale-${lang}`}
      >
        <a href="#main" className="skip-link">
          {lang === "ar" ? "انتقل إلى المحتوى" : "Skip to content"}
        </a>
        <header className="site-header">
          <div className="header-inner">
            <Brand lang={lang} />
            <nav
              className="desktop-nav"
              aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}
            >
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={
                    pathname.replace(/\/$/, "") ===
                      item.href.replace(/\/$/, "") ||
                    (pathname === "/" && item.href === "/ar/")
                      ? "active"
                      : ""
                  }
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="header-actions">
              <Link
                className="language-switch"
                href={switchHref}
                lang={otherLang}
                aria-label={
                  lang === "ar" ? "Switch to English" : "التبديل للعربية"
                }
              >
                <Globe2 size={16} strokeWidth={1.4} />
                <span>{lang === "ar" ? "EN" : "عربي"}</span>
              </Link>
              <ContactButton
                lang={lang}
                className="button button-dark header-contact"
              />
              <button
                className="mobile-menu-button"
                aria-label={menuOpen ? c.close : c.menu}
                aria-expanded={menuOpen}
                aria-controls="mobile-nav"
                onClick={() => setMenuOpen(!menuOpen)}
              >
                {menuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
          {menuOpen && (
            <nav className="mobile-nav" id="mobile-nav" aria-label={c.menu}>
              {nav.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                  <DirectionArrow lang={lang} />
                </Link>
              ))}
              <ContactButton lang={lang} />
            </nav>
          )}
        </header>
        {children}
        <footer className="footer">
          <div className="footer-top">
            <Brand lang={lang} light />
            <p>{c.footerDescription}</p>
            <a href="#main" className="back-top">
              {lang === "ar" ? "إلى الأعلى" : "Back to top"}
              <span>↑</span>
            </a>
          </div>
          <div className="footer-bottom">
            <p>
              © {new Date().getFullYear()} {c.footerRights}
            </p>
            <nav
              aria-label={lang === "ar" ? "روابط التذييل" : "Footer navigation"}
            >
              {nav.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
                    <div
          className="footer-company-info"
          dir={lang === "ar" ? "rtl" : "ltr"}
        >
          <div className="footer-company-data">
            <p>
              <span>
                {lang === "ar" ? "الرقم الوطني الموحد:" : "Unified National Number:"}
              </span>
              <bdi dir="ltr">7004003393</bdi>
            </p>
            <p>
              <span>
                {lang === "ar" ? "رقم السجل التجاري:" : "Commercial Registration:"}
              </span>
              <bdi dir="ltr">4650200510</bdi>
            </p>
          </div>

          <Image
            src="/images/business-qr.png"
            alt={lang === "ar" ? "رمز QR للمنشأة" : "Business QR code"}
            width={96}
            height={96}
            className="footer-qr"
          />
        </div>
            <span className="footer-country">
              <span className="status-dot" />
              {c.saudi}
            </span>
          </div>
        </footer>
        <dialog
          ref={dialog}
          className="contact-dialog"
          onClick={(event) => {
            if (event.target === event.currentTarget) closeContact();
          }}
          aria-labelledby="contact-title"
        >
          <div className="dialog-content">
            <button
              className="dialog-close"
              aria-label={c.close}
              onClick={closeContact}
            >
              <X size={22} />
            </button>
            <span className="eyebrow">
              <Plus size={14} />
              {c.contactEyebrow}
            </span>
            <h2 id="contact-title">{c.contactModalTitle}</h2>
            <p className="muted">{c.contactModalDescription}</p>
            <p className="muted" style={{ marginTop: 12 }}>
              <span dir="ltr">{WHATSAPP_DISPLAY_NUMBER}</span>
            </p>
            {draft ? (
              <div className="draft-ready">
                <MessageCircle size={30} />
                <p role="status">{c.whatsappReady}</p>
                <pre>{draft}</pre>
                <p className="form-note">{c.whatsappFallback}</p>
                <div className="draft-actions">
                  <a
                    className="button button-dark"
                    href={buildWhatsAppUrl(draft)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {c.openWhatsApp}
                    <MessageCircle size={17} />
                  </a>
                  <button className="button button-outline" onClick={copyDraft}>
                    {copied ? c.copied : c.copy}
                    {copied ? <Check size={17} /> : <Copy size={17} />}
                  </button>
                </div>
                <button className="text-link" onClick={() => setDraft("")}>
                  {lang === "ar" ? "تعديل التفاصيل" : "Edit details"}
                </button>
              </div>
            ) : (
              <form onSubmit={openWhatsApp}>
                <div className="form-grid">
                  <label>
                    {c.nameLabel}
                    <input
                      name="name"
                      defaultValue={fields.name}
                      autoComplete="name"
                      required
                      maxLength={120}
                    />
                  </label>
                  <label>
                    {c.emailLabel}
                    <input
                      name="email"
                      defaultValue={fields.email}
                      type="email"
                      autoComplete="email"
                      required
                      maxLength={180}
                      dir="ltr"
                    />
                  </label>
                </div>
                <label>
                  {c.projectLabel}
                  <select name="type" defaultValue={fields.type}>
                    <option>{c.residentialOption}</option>
                    <option>{c.commercialOption}</option>
                    <option>{c.otherOption}</option>
                  </select>
                </label>
                <label>
                  {c.messageLabel}
                  <textarea
                    name="message"
                    defaultValue={fields.message}
                    required
                    minLength={10}
                    maxLength={5000}
                    rows={4}
                  />
                </label>
                <p className="form-note">{c.formNote}</p>
                <button className="button button-dark" type="submit">
                  {c.formButton}
                  <MessageCircle size={19} />
                </button>
              </form>
            )}
          </div>
        </dialog>
      </div>
    </ContactContext.Provider>
  );
}
