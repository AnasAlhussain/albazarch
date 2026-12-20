import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/site";
import { structuredData } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { Document } from "@/components/Document";
export const metadata: Metadata = { icons: { icon: "/favicon.svg" } };
export const dynamicParams = false;
export function generateStaticParams() {
  return [{ lang: "ar" }, { lang: "en" }];
}
export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <Document lang={lang}>
      <SiteShell lang={lang}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(lang)).replace(
              /</g,
              "\\u003c",
            ),
          }}
        />
        {children}
      </SiteShell>
    </Document>
  );
}
