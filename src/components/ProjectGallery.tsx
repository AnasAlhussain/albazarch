"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, Plus } from "lucide-react";
import { content } from "@/lib/content";
import { images, type Locale } from "@/lib/site";
import { DirectionArrow } from "./SiteShell";

type Category = "all" | "residential" | "commercial" | "interiors";
export function ProjectGallery({ lang }: { lang: Locale }) {
  const c = content[lang];
  const [category, setCategory] = useState<Category>("all");
  const [selected, setSelected] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const projects = [
    {
      category: "residential",
      image: images.hero,
      name: lang === "ar" ? "سكون الحجر" : "Stillness in stone",
      type: c.residential,
      number: "01",
      description:
        lang === "ar"
          ? "تصور لكتل حجرية أفقية تحتضن الضوء والظل، في حوار هادئ مع المشهد الصحراوي."
          : "A study of horizontal stone volumes embracing light and shade in quiet dialogue with a desert landscape.",
    },
    {
      category: "commercial",
      image: images.commercial,
      name: lang === "ar" ? "إيقاع الواجهة" : "Rhythm of the facade",
      type: c.commercial,
      number: "02",
      description:
        lang === "ar"
          ? "استكشاف للإيقاع والتكرار والعمق في واجهة معاصرة بخامات طبيعية."
          : "An exploration of rhythm, repetition and depth in a contemporary facade shaped by natural materials.",
    },
    {
      category: "interiors",
      image: images.interior,
      name: lang === "ar" ? "فناء الضوء" : "Courtyard of light",
      type: c.interiors,
      number: "03",
      description:
        lang === "ar"
          ? "تصور لفراغ داخلي يستمد هدوءه من الضوء الطبيعي وملمس الحجر وحضور الطبيعة."
          : "An interior study finding its stillness in natural light, tactile stone and a connection to nature.",
    },
  ];
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("category");
    if (
      value === "residential" ||
      value === "commercial" ||
      value === "interiors"
    )
      setCategory(value);
  }, []);
  function filter(value: Category) {
    setCategory(value);
    const url = new URL(window.location.href);
    if (value === "all") url.searchParams.delete("category");
    else url.searchParams.set("category", value);
    window.history.replaceState(null, "", url.pathname + url.search);
  }
  function open(index: number) {
    setSelected(index);
    dialog.current?.showModal();
  }
  const project = selected === null ? null : projects[selected];
  const categories: { key: Category; text: string }[] = [
    { key: "all", text: c.all },
    { key: "residential", text: c.residential },
    { key: "commercial", text: c.commercial },
    { key: "interiors", text: c.interiors },
  ];
  return (
    <div className="gallery-container">
      <div className="gallery-controls">
        <div
          className="gallery-filters"
          role="group"
          aria-label={lang === "ar" ? "تصفية التصورات" : "Filter concepts"}
        >
          {categories.map((item) => (
            <button
              aria-pressed={category === item.key}
              key={item.key}
              className={category === item.key ? "selected" : ""}
              onClick={() => filter(item.key)}
            >
              {item.text}
              <span>{item.key === "all" ? "03" : "01"}</span>
            </button>
          ))}
        </div>
        <span className="gallery-total" role="status" aria-live="polite">
          {category === "all" ? "03" : "01"}{" "}
          {lang === "ar" ? "تصورات" : "concepts"}
        </span>
      </div>
      <div className="gallery-grid">
        {projects.map((p, index) =>
          category === "all" || p.category === category ? (
            <button
              key={p.number}
              className={`project-tile gallery-tile gallery-tile-${index}`}
              onClick={() => open(index)}
              aria-label={`${p.name} — ${lang === "ar" ? "عرض التفاصيل" : "View details"}`}
            >
              <div className="project-image">
                <Image
                  src={p.image}
                  alt={`${p.name} — ${c.projectNote}`}
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
                <span className="image-badge">{c.concept}</span>
                <span className="project-open">
                  <Plus size={24} strokeWidth={1.2} />
                </span>
              </div>
              <div className="project-caption">
                <h2>{p.name}</h2>
                <span>
                  {p.type}
                  <i />
                  {p.number}
                </span>
              </div>
            </button>
          ) : null,
        )}
      </div>
      <p className="section-disclaimer">{c.projectNote}</p>
      <dialog
        ref={dialog}
        className="project-dialog"
        aria-labelledby="project-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="dialog-close"
          onClick={() => dialog.current?.close()}
          aria-label={c.close}
        >
          <X />
        </button>
        {project && (
          <>
            <div className="project-dialog-image">
              <Image
                src={project.image}
                alt={`${project.name} — ${c.projectNote}`}
                fill
                sizes="90vw"
              />
            </div>
            <div className="project-dialog-copy">
              <span className="eyebrow">
                {project.type} / {c.concept}
              </span>
              <h2 id="project-title">{project.name}</h2>
              <p>{project.description}</p>
              <p className="project-dialog-note">{c.projectNote}</p>
              <button
                className="text-link"
                onClick={() => dialog.current?.close()}
              >
                {lang === "ar" ? "العودة للتصورات" : "Back to concepts"}
                <DirectionArrow lang={lang} />
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
