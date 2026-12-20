import Image from "next/image";
import Link from "next/link";
import { Plus, ArrowDown, MoveUpRight } from "lucide-react";
import { content } from "@/lib/content";
import { images, type Locale } from "@/lib/site";
import { ContactButton, DirectionArrow } from "./SiteShell";

export function Eyebrow({
  children,
  number,
  light = false,
}: {
  children: React.ReactNode;
  number?: string;
  light?: boolean;
}) {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span className="eyebrow-mark">✳</span>
      <span>{children}</span>
      {number && (
        <span className="section-number" dir="ltr">
          {number}
        </span>
      )}
    </div>
  );
}
export function Hero({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <Image
        src={images.hero}
        alt={
          lang === "ar"
            ? "تصور معماري لفيلا حجرية معاصرة في بيئة صحراوية، للعرض التوضيحي فقط"
            : "Illustrative contemporary limestone villa in a desert setting"
        }
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-shade" />
      <div className="hero-top">
        <span className="hero-kicker">
          <span className="status-dot" />
          {lang === "ar"
            ? "رؤية معمارية. بروح سعودية."
            : "An architectural vision. A Saudi spirit."}
        </span>
        <a href="#experience" className="experience-pill">
          <span className="cube-icon">◇</span>
          <span>
            {lang === "ar" ? "استكشف البُعد الثالث" : "Explore in 3D"}
          </span>
          <Plus size={14} />
        </a>
      </div>
      <div className="hero-copy">
        <span className="hero-overline" dir="ltr">
          ALBAZ ALARABI — ARCHITECTURE
        </span>
        <h1 id="hero-heading">
          {lang === "ar" ? (
            <>
              نبني الرؤية.
              <br />
              <span>لنُلهم الحياة.</span>
            </>
          ) : (
            <>
              A vision built.
              <br />
              <span>A life inspired.</span>
            </>
          )}
        </h1>
        <p>{c.heroDescription}</p>
        <div className="hero-buttons">
          <Link href={`/${lang}/projects/`} className="button button-cream">
            {lang === "ar" ? "استكشف التصورات" : "Explore concepts"}
            <DirectionArrow lang={lang} diagonal />
          </Link>
          <Link href={`/${lang}/about/`} className="hero-secondary">
            {c.aboutLink}
            <DirectionArrow lang={lang} />
          </Link>
        </div>
      </div>
      <div className="hero-bottom">
        <a href="#selected" className="scroll-link">
          <span className="scroll-icon">
            <ArrowDown size={17} />
          </span>
          {c.scroll}
        </a>
      
        <div className="hero-index" dir="ltr">
          <span>01</span>
          <i />
          <span>03</span>
        </div>
      </div>
    </section>
  );
}
export function IntroBand({ lang }: { lang: Locale }) {
  return (
    <div className="intro-band">
      <span className="intro-band-label">
        {lang === "ar" ? "الفكرة تبدأ هنا" : "It begins with an idea"}
      </span>
      <p>
        {lang === "ar" ? (
          <>
            حيث تتناغم <em>الرؤية</em> مع المكان،
            <br className="mobile-only" /> ويصبح لكل تفصيل معنى.
          </>
        ) : (
          <>
            Where <em>vision</em> meets place,
            <br className="mobile-only" /> and every detail finds meaning.
          </>
        )}
      </p>
      <span className="intro-symbol" aria-hidden="true">
        ✳
      </span>
    </div>
  );
}
export function ProjectPreview({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="section selected-section" id="selected">
      <div className="section-heading">
        <div>
          <Eyebrow number="01 /">{c.selectedEyebrow}</Eyebrow>
          <h2>
            {c.selectedTitle}
            <span className="accent-dot">.</span>
          </h2>
        </div>
        <Link href={`/${lang}/projects/`} className="text-link">
          {c.viewAll}
          <DirectionArrow lang={lang} diagonal />
        </Link>
      </div>
      <div className="project-editorial">
        <Link
          className="project-tile project-tile-large"
          href={`/${lang}/projects/?category=residential`}
        >
          <div className="project-image">
            <Image
              src={images.hero}
              alt={
                lang === "ar"
                  ? "تصور سكني لكتل حجرية معاصرة ونخلة في ضوء الشمس"
                  : "Residential concept with contemporary stone volumes and a palm tree"
              }
              fill
              sizes="(max-width: 700px) 100vw, 58vw"
            />
            <span className="image-badge">{c.concept}</span>
            <span className="project-open">
              <DirectionArrow lang={lang} diagonal size={26} />
            </span>
          </div>
          <div className="project-caption">
            <h3>{lang === "ar" ? "سكون الحجر" : "Stillness in stone"}</h3>
            <span>
              {c.residential}
              <i />
              01
            </span>
          </div>
        </Link>
        <Link
          className="project-tile project-tile-small"
          href={`/${lang}/projects/?category=commercial`}
        >
          <div className="project-image">
            <Image
              src={images.commercial}
              alt={
                lang === "ar"
                  ? "تصور تجاري لواجهة حجرية ذات إيقاع رأسي معاصر"
                  : "Commercial concept with a rhythmic contemporary stone facade"
              }
              fill
              sizes="(max-width: 700px) 100vw, 38vw"
            />
            <span className="image-badge">{c.concept}</span>
            <span className="project-open">
              <DirectionArrow lang={lang} diagonal size={26} />
            </span>
          </div>
          <div className="project-caption">
            <h3>{lang === "ar" ? "إيقاع الواجهة" : "Rhythm of the facade"}</h3>
            <span>
              {c.commercial}
              <i />
              02
            </span>
          </div>
        </Link>
      </div>
      <p className="section-disclaimer">{c.selectedDescription}</p>
    </section>
  );
}
export function AboutSection({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="about-section">
      <div className="about-photo">
        <Image
          src={images.detail}
          alt={
            lang === "ar"
              ? "دراسة بصرية للظل وكتلة حجرية معمارية"
              : "A concept study of light, shadow and stone architectural form"
          }
          fill
          sizes="(max-width: 750px) 100vw, 45vw"
        />
        <span className="vertical-caption" dir="ltr">
          FORM. LIGHT. PURPOSE.
        </span>
        <span className="image-badge">{c.concept}</span>
      </div>
      <div className="about-copy">
        <Eyebrow number="02 /">{c.aboutEyebrow}</Eyebrow>
        <h2>
          {lang === "ar" ? (
            <>
              أكثر من مبانٍ.
              <br />
              <span>علاقة مع المكان.</span>
            </>
          ) : (
            <>
              Beyond buildings.
              <br />
              <span>A sense of place.</span>
            </>
          )}
        </h2>
        <p>{c.aboutDescription}</p>
        <div className="about-divider" />
        <p className="about-statement">
          {lang === "ar"
            ? "نستكشف ما يمكن أن تكون عليه العمارة، حين تلتقي الفكرة الواضحة بالتفاصيل المدروسة."
            : "Exploring what architecture can be when a clear idea meets a considered detail."}
        </p>
        <Link href={`/${lang}/about/`} className="text-link">
          {c.aboutCta}
          <DirectionArrow lang={lang} diagonal />
        </Link>
      </div>
    </section>
  );
}
export function ServiceSection({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="section services-section" id="services">
      <div className="service-intro">
        <Eyebrow number="03 /">{c.servicesEyebrow}</Eyebrow>
        <h2>
          {c.servicesTitle}
          <span className="accent-dot">.</span>
        </h2>
        <p>{c.servicesDescription}</p>
      </div>
      <div className="service-list">
        {[
          { title: c.architecture, desc: c.architectureDescription, no: "01" },
          { title: c.construction, desc: c.constructionDescription, no: "02" },
        ].map((s) => (
          <details className="service-row" key={s.no}>
            <summary>
              <span className="service-no">{s.no}</span>
              <h3>{s.title}</h3>
              <span className="service-toggle">
                <Plus size={22} strokeWidth={1} />
              </span>
            </summary>
            <div className="service-detail">
              <p>{s.desc}</p>
              <span>{c.pending}</span>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
export function Principles({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="section principles-section">
      <div className="principles-title">
        <Eyebrow>{c.whyEyebrow}</Eyebrow>
        <h2>
          {c.whyTitle}
          <span className="accent-dot">.</span>
        </h2>
      </div>
      <div className="principles-grid">
        {[
          { title: c.principle1, description: c.principle1Description },
          { title: c.principle2, description: c.principle2Description },
          { title: c.principle3, description: c.principle3Description },
        ].map((p, i) => (
          <article key={p.title}>
            <span className="principle-number">0{i + 1}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function ContactSection({ lang }: { lang: Locale }) {
  const c = content[lang];
  return (
    <section className="contact-section" id="contact">
      <Image
        src={images.interior}
        alt={
          lang === "ar"
            ? "تصور لفناء داخلي هادئ يضيئه نور طبيعي"
            : "Illustrative sunlit courtyard and tranquil interior"
        }
        fill
        sizes="100vw"
      />
      <div className="contact-shade" />
      <div className="contact-section-copy">
        <Eyebrow light>{c.contactEyebrow}</Eyebrow>
        <h2>
          {lang === "ar" ? (
            <>
              كل مشروع عظيم،
              <br />
              يبدأ <em>بفكرة.</em>
            </>
          ) : (
            <>
              Every great space
              <br />
              begins with <em>an idea.</em>
            </>
          )}
        </h2>
        <ContactButton lang={lang} className="button button-cream">
          {c.contactButton}
        </ContactButton>
        <p>{c.contactHandoffNote}</p>
      </div>
      <span className="contact-image-note">{c.concept}</span>
    </section>
  );
}
