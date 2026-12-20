import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { content } from "@/lib/content";
import { images, isLocale } from "@/lib/site";
import { pageMetadata, breadcrumbData } from "@/lib/seo";
import { Eyebrow, Principles, ContactSection } from "@/components/Sections";
import { ArchitecturalModel } from "@/components/ArchitecturalModel";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  return pageMetadata(isLocale(lang) ? lang : "ar", "about");
}
export default async function AboutPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = content[lang];
  const breadcrumb = breadcrumbData(lang, "about");
  return (
    <main id="main">
      {breadcrumb && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
      )}
      <section className="page-intro about-page-intro">
        <nav
          className="breadcrumb"
          aria-label={lang === "ar" ? "مسار الصفحة" : "Breadcrumb"}
        >
          <Link href={`/${lang}/`}>{c.navHome}</Link>
          <span>/</span>
          <span>{c.navAbout}</span>
        </nav>
        <Eyebrow>{c.aboutEyebrow}</Eyebrow>
        <div className="page-intro-row">
          <h1>
            {lang === "ar" ? (
              <>
                عمارة تبدأ <span>بالمعنى.</span>
              </>
            ) : (
              <>
                Architecture starts
                <br />
                with <span>meaning.</span>
              </>
            )}
          </h1>
          <p>{c.aboutPageDescription}</p>
        </div>
      </section>
      <section className="about-wide-photo">
        <Image
          src={images.interior}
          alt={
            lang === "ar"
              ? "تصور داخلي يربط الفراغ بفناء شجرة زيتون وضوء طبيعي"
              : "Illustrative interior connected to a naturally lit olive-tree courtyard"
          }
          fill
          priority
          sizes="100vw"
        />
        <span className="image-badge">{c.concept}</span>
        <span className="wide-photo-caption" dir="ltr">
          A DIALOGUE BETWEEN LIGHT & SPACE
        </span>
      </section>
      <section className="section approach-section">
        <div>
          <Eyebrow>01 / {lang === "ar" ? "الفكرة" : "The idea"}</Eyebrow>
          <h2>
            {c.approachTitle}
            <span className="accent-dot">.</span>
          </h2>
        </div>
        <div>
          <p className="approach-lead">
            {lang === "ar"
              ? "نرى في كل فراغ فرصة لطرح سؤال جديد: كيف يمكن للمكان أن يجعل الحياة أفضل؟"
              : "Every space offers a question: how can a place make everyday life better?"}
          </p>
          <p>{c.approachDescription}</p>
        </div>
      </section>
      <ArchitecturalModel lang={lang} />
      <Principles lang={lang} />
      <ContactSection lang={lang} />
    </main>
  );
}
