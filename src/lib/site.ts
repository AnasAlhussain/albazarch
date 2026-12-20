export const images = {
  hero: "/images/albaz-hero.webp",
  commercial: "/images/albaz-commercial.webp",
  interior: "/images/albaz-interior.webp",
  detail: "/images/albaz-detail.webp",
} as const;

export type Locale = "ar" | "en";
export function isLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function languageHref(pathname: string, target: Locale): string {
  return pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${target}`);
}

export const siteOrigin = (() => {
  const value = process.env.NEXT_PUBLIC_SITE_URL;
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.origin : undefined;
  } catch {
    return undefined;
  }
})();
