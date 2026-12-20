import type { Metadata } from "next";
import { images, siteOrigin, type Locale } from "./site";

type Page = "home" | "about" | "projects";
const titles = {
  ar: {
    home: "الباز العربي | رؤية معمارية تصنع الفرق",
    about: "عن الباز العربي | العمارة والإنشاءات في السعودية",
    projects: "المشاريع والخدمات | الباز العربي",
  },
  en: {
    home: "Albaz Alarabi | Architecture with Intention",
    about: "About Albaz Alarabi | Architecture in Saudi Arabia",
    projects: "Projects & Services | Albaz Alarabi",
  },
};
const descriptions = {
  ar: {
    home: "اكتشف الباز العربي، موقع معماري موجّه للسوق السعودي. رؤية معاصرة للعمارة والإنشاءات، وتجربة بصرية تستكشف الفراغ والضوء والتفاصيل.",
    about:
      "تعرّف على الباز العربي وتوجّه الموقع في العمارة والإنشاءات للسوق السعودي. مساحة لاكتشاف الفكرة والعلاقة بين الإنسان والمكان.",
    projects:
      "استكشف دراسات معمارية تصوّرية ومجالات العمارة والإنشاءات لدى الباز العربي. الأعمال المعروضة مرجع بصري وليست مشاريع منفذة للشركة.",
  },
  en: {
    home: "Discover Albaz Alarabi, an architectural website for the Saudi market. A considered perspective on architecture, construction, space, light and detail.",
    about:
      "Meet Albaz Alarabi and explore a considered architectural perspective for Saudi Arabia, centered on the relationship between people and place.",
    projects:
      "Explore illustrative architectural studies and architecture and construction areas at Albaz Alarabi. Visuals are concepts, not completed company projects.",
  },
};
export function pageMetadata(lang: Locale, page: Page): Metadata {
  const suffix = page === "home" ? "" : `/${page}`;
  const path = `/${lang}${suffix}/`;
  const url = siteOrigin ? `${siteOrigin}${path}` : undefined;
  const socialImage = siteOrigin ? `${siteOrigin}${images.hero}` : undefined;
  return {
    title: titles[lang][page],
    description: descriptions[lang][page],
    keywords:
      lang === "ar"
        ? ["الباز العربي", "العمارة في السعودية", "الإنشاءات", "عمارة معاصرة"]
        : [
            "Albaz Alarabi",
            "Saudi architecture",
            "construction",
            "contemporary architecture",
          ],
    ...(siteOrigin
      ? {
          alternates: {
            canonical: url,
            languages: {
              "ar-SA": `${siteOrigin}/ar${suffix}/`,
              "en-SA": `${siteOrigin}/en${suffix}/`,
              "x-default": `${siteOrigin}/ar${suffix}/`,
            },
          },
        }
      : {}),
    openGraph: {
      title: titles[lang][page],
      description: descriptions[lang][page],
      siteName: "Albaz Alarabi | الباز العربي",
      type: "website",
      locale: lang === "ar" ? "ar_SA" : "en_SA",
      alternateLocale: lang === "ar" ? "en_SA" : "ar_SA",
      ...(url ? { url } : {}),
      ...(socialImage
        ? {
            images: [
              {
                url: socialImage,
                width: 1920,
                height: 1080,
                alt:
                  lang === "ar"
                    ? "تصور معماري توضيحي"
                    : "Illustrative architectural concept",
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: titles[lang][page],
      description: descriptions[lang][page],
      ...(socialImage ? { images: [socialImage] } : {}),
    },
  };
}

export function structuredData(lang: Locale) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: lang === "ar" ? "الباز العربي" : "Albaz Alarabi",
      alternateName: lang === "ar" ? "Albaz Alarabi" : "الباز العربي",
      ...(siteOrigin ? { url: siteOrigin } : {}),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Albaz Alarabi | الباز العربي",
      inLanguage: ["ar-SA", "en-SA"],
      ...(siteOrigin ? { url: siteOrigin } : {}),
    },
  ];
}

export function breadcrumbData(lang: Locale, page: "about" | "projects") {
  if (!siteOrigin) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: lang === "ar" ? "الرئيسية" : "Home",
        item: `${siteOrigin}/${lang}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: titles[lang][page],
        item: `${siteOrigin}/${lang}/${page}/`,
      },
    ],
  };
}
