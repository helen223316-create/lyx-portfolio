"use client";

import { useEffect, useState } from "react";
import type { Project } from "./projects/data";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

type Lightbox = {
  images: string[];
  index: number;
  label: string;
};

const landscapeImages = new Set([
  "/projects/wechat/article-04.webp",
  "/projects/hanging/hero.webp",
  "/projects/hanging/axonometric.webp",
  "/projects/hanging/explosion.webp",
  "/projects/photo/look-01.webp",
  "/projects/photo/look-02.webp",
]);

export function WorksGallery({ projects }: { projects: Project[] }) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<Lightbox | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowLeft") {
        setLightbox((current) => current && ({
          ...current,
          index: (current.index - 1 + current.images.length) % current.images.length,
        }));
      }
      if (event.key === "ArrowRight") {
        setLightbox((current) => current && ({
          ...current,
          index: (current.index + 1) % current.images.length,
        }));
      }
    };
    document.body.classList.add("lightbox-open");
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.classList.remove("lightbox-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox]);

  return (
    <>
      <div className="project-list">
        {projects.map((project, index) => {
          const images = Array.from(new Set(project.slides.flatMap((slide) => slide.images ?? [])));
          const imageGroups = [
            {
              key: "landscape",
              label: project.slug === "wechat-editorial"
                ? "四川大学博物馆公众号图文编辑"
                : "Landscape / 横向作品",
              items: images
                .map((image, imageIndex) => ({ image, imageIndex }))
                .filter(({ image }) => landscapeImages.has(image)),
            },
            {
              key: "portrait",
              label: project.slug === "wechat-editorial"
                ? "LINK创新服装大会公众号新闻编辑"
                : "Portrait / 竖向作品",
              items: images
                .map((image, imageIndex) => ({ image, imageIndex }))
                .filter(({ image }) => !landscapeImages.has(image)),
            },
          ].filter((group) => group.items.length > 0);
          const showGroupLabels = imageGroups.length > 1 && project.slug !== "fashion-photography";
          const isOpen = activeSlug === project.slug;
          return (
            <article
              className={`project-item ${isOpen ? "is-open" : ""}`}
              key={project.slug}
              onMouseEnter={() => setActiveSlug(project.slug)}
              onMouseLeave={() => {
                if (!lightbox) setActiveSlug(null);
              }}
            >
              <button
                className="project-row"
                type="button"
                aria-expanded={isOpen}
                aria-controls={`gallery-${project.slug}`}
                onClick={() => setActiveSlug(isOpen ? null : project.slug)}
                onFocus={() => setActiveSlug(project.slug)}
              >
                <span className="project-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="project-title-wrap">
                  <strong>{project.title}</strong>
                  <small>{project.englishTitle}</small>
                </span>
                <span className="project-type">{project.type}</span>
                <span className="project-arrow" aria-hidden="true">↓</span>
              </button>

              <div className="project-expand" id={`gallery-${project.slug}`}>
                <div className="expand-meta">
                  <p>{project.intro}</p>
                  <span>{project.role}</span>
                </div>
                <div className="project-gallery-groups">
                  {imageGroups.map((group) => (
                    <section className="gallery-group" key={group.key} aria-label={`${project.title} ${group.label}`}>
                      {showGroupLabels && <p className="gallery-group-label">{group.label}</p>}
                      <div className="project-gallery-board">
                        {group.items.map(({ image, imageIndex }) => (
                          <button
                            className="gallery-image-button"
                            type="button"
                            key={image}
                            onClick={() => setLightbox({ images, index: imageIndex, label: project.title })}
                            aria-label={`查看${project.title}大图 ${imageIndex + 1}`}
                          >
                            <img src={`${basePath}${image}`} alt={`${project.title} 作品 ${imageIndex + 1}`} loading="lazy" />
                            <span>View image ↗</span>
                          </button>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={`${lightbox.label} 大图查看`}>
          <button className="lightbox-backdrop" type="button" onClick={() => setLightbox(null)} aria-label="关闭大图" />
          <div className="lightbox-content">
            <div className="lightbox-top">
              <span>{lightbox.label} · {lightbox.index + 1}/{lightbox.images.length}</span>
              <button type="button" onClick={() => setLightbox(null)}>Close ×</button>
            </div>
            <img src={`${basePath}${lightbox.images[lightbox.index]}`} alt={`${lightbox.label} 大图 ${lightbox.index + 1}`} />
            {lightbox.images.length > 1 && (
              <div className="lightbox-controls">
                <button type="button" onClick={() => setLightbox((current) => current && ({ ...current, index: (current.index - 1 + current.images.length) % current.images.length }))}>← Previous</button>
                <button type="button" onClick={() => setLightbox((current) => current && ({ ...current, index: (current.index + 1) % current.images.length }))}>Next →</button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
