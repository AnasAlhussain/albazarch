import type { Metadata } from "next";
import Image from "next/image";
import {
  ExternalLink,
  Instagram,
  Link2,
  Mail,
  MessageCircle,
  Music2,
  Ghost,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteShareButton } from "@/components/SiteShareButton";
import { profile, type SocialId } from "@/lib/profile";
import { siteOrigin } from "@/lib/site";
import "../bio.css";

const pageTitle = "الاء الحسين | روابط التواصل";
const pageDescription = "حسابات الاء الحسين على Snapchat وTikTok وInstagram، بالإضافة إلى WhatsApp والبريد الإلكتروني.";
const pageUrl = siteOrigin ? `${siteOrigin}/${profile.slug}/` : undefined;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  keywords: ["الاء الحسين", "Alaa Alhussain", "حسابات التواصل الاجتماعي", "روابط الاء الحسين"],
  ...(pageUrl ? { alternates: { canonical: pageUrl } } : {}),
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    siteName: "الاء الحسين | Alaa Alhussain",
    locale: "ar_SA",
    type: "profile",
    ...(pageUrl ? { url: pageUrl } : {}),
  },
  twitter: { card: "summary", title: pageTitle, description: pageDescription },
};

const icons = {
  snapchat: Ghost,
  tiktok: Music2,
  instagram: Instagram,
  email: Mail,
  whatsapp: MessageCircle,
} satisfies Record<SocialId, LucideIcon>;

function SocialIcon({ id, size = 22 }: { id: SocialId; size?: number }) {
  const Icon = icons[id];
  return <Icon width={size} height={size} strokeWidth={1.8} aria-hidden="true" />;
}

const profileSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.nameEn,
  description: pageDescription,
  ...(pageUrl ? { url: pageUrl } : {}),
  sameAs: profile.socials
    .map((social) => social.href)
    .filter((href) => href.startsWith("https://")),
};

export default function AlaaBioPage() {
  return (
    <main className="bio-page" id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c") }}
      />
      <div className="bio-shell">
        <header className="bio-toolbar">
          <a className="bio-home" href="/" aria-label="العودة إلى الموقع الرئيسي">
            <Link2 size={21} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <span className="bio-handle" dir="ltr">@{profile.slug}</span>
          <SiteShareButton />
        </header>

        <section className="bio-profile" aria-labelledby="profile-name">
          <div className="bio-avatar">
            <Image
              className="bio-avatar-image"
              src={profile.avatarUrl}
              alt={`الصورة الشخصية لـ ${profile.name}`}
              fill
              sizes="108px"
              priority
            />
          </div>
          <h1 id="profile-name">{profile.name}</h1>
          <p className="bio-name-en" dir="ltr">{profile.nameEn}</p>
          <p className="bio-description">{profile.description}</p>
        </section>

        <nav className="bio-socials" aria-label="انتقال سريع إلى منصات التواصل">
          {profile.socials.map((social) => (
            <a key={social.id} href={`#social-${social.id}`} aria-label={`عرض رابط ${social.name}`} title={social.name}>
              <SocialIcon id={social.id} />
            </a>
          ))}
        </nav>

        <section className="bio-links" aria-labelledby="social-heading">
          <div className="bio-section-heading">
            <span className="bio-section-mark" aria-hidden="true">✳</span>
            <h2 id="social-heading">حساباتي وطرق التواصل</h2>
            <p>اختاروا المنصة المناسبة للمتابعة أو التواصل</p>
          </div>
          <ul className="bio-link-list">
            {profile.socials.map((social) => (
              <li key={social.id} id={`social-${social.id}`}>
                <a
                  className="bio-link-card"
                  href={social.href}
                  {...(social.href.startsWith("https://")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <span className="bio-link-icon"><SocialIcon id={social.id} size={23} /></span>
                  <span className="bio-link-name" dir="ltr">{social.name}</span>
                  <span className="bio-link-status">{social.actionText}</span>
                  <ExternalLink size={15} className="bio-link-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
        <footer className="bio-footer">
          <span>{profile.name}</span><span className="bio-footer-dot">·</span><span dir="ltr">{profile.nameEn}</span>
        </footer>
      </div>
    </main>
  );
}
