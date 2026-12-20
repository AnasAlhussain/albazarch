import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { isLocale } from "@/lib/site";
import { pageMetadata, breadcrumbData } from "@/lib/seo";
import { Eyebrow, ServiceSection, ContactSection } from "@/components/Sections";
import { ProjectGallery } from "@/components/ProjectGallery";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(isLocale(lang) ? lang : "ar", "projects");
}
export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = content[lang];
  const breadcrumb = breadcrumbData(lang, "projects");
  return (
    <main id="main">
      {breadcrumb && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
      )}
      <section className="page-intro">
        <nav
          className="breadcrumb"
          aria-label={lang === "ar" ? "مسار الصفحة" : "Breadcrumb"}
        >
          <Link href={`/${lang}/`}>{c.navHome}</Link>
          <span>/</span>
          <span>{c.navProjects}</span>
        </nav>
        <Eyebrow>{c.selectedEyebrow}</Eyebrow>
        <div className="page-intro-row">
          <h1>
            {lang === "ar" ? (
              <>
                أفكار تأخذ <span>شكلًا.</span>
              </>
            ) : (
              <>
                Ideas taking
                <br />
                <span>shape.</span>
              </>
            )}
          </h1>
          <p>{c.projectsPageDescription}</p>
        </div>
      </section>
      <ProjectGallery lang={lang} />
      <ServiceSection lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}
