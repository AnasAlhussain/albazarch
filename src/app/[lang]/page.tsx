import { notFound } from "next/navigation";
import { isLocale } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";
import {
  Hero,
  IntroBand,
  ProjectPreview,
  AboutSection,
  ServiceSection,
  Principles,
  ContactSection,
} from "@/components/Sections";
import { ArchitecturalModel } from "@/components/ArchitecturalModel";
import { Metadata } from "next/dist/lib/metadata/types/metadata-interface";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(isLocale(lang) ? lang : "ar", "home");
}
export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <main id="main">
      <Hero lang={lang} />
      <IntroBand lang={lang} />
      <ProjectPreview lang={lang} />
      <AboutSection lang={lang} />
      <ArchitecturalModel lang={lang} />
      <Principles lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}
export const metadata: Metadata = {
  // اترك الأسطر الموجودة كما هي
  verification: {
    google: "uOjbflJM_Bh5w-IXCIkDrkWCqYHWhOoWl9KPH0fG9xM",
  },
};
