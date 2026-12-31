"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Project } from "../lib/projects";

export default function WorkIndex({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const positionPreview = (clientX: number, clientY: number) => {
    const el = previewRef.current;
    if (!el) return;
    const width = el.offsetWidth || 340;
    const height = el.offsetHeight || 220;
    const gap = 26;
    const maxX = window.innerWidth - width - 16;
    const maxY = window.innerHeight - height - 16;
    const x = Math.min(Math.max(16, clientX + gap), Math.max(16, maxX));
    const y = Math.min(
      Math.max(16, clientY - height - 18),
      Math.max(16, maxY),
    );
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  const activeProject = active !== null ? projects[active] : null;

  return (
    <>
      <div
        className="work-list"
        onPointerMove={(event) => {
          if (active !== null) positionPreview(event.clientX, event.clientY);
        }}
        onPointerLeave={() => setActive(null)}
      >
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            className="work-row"
            data-active={active === index}
            aria-label={`${project.title} case study`}
            onPointerEnter={(event) => {
              setActive(index);
              positionPreview(event.clientX, event.clientY);
            }}
            onFocus={() => setActive(index)}
            onBlur={() => setActive(null)}
          >
            <span className="work-row__title">{project.title}</span>
            <span className="work-row__meta">
              <span className="work-row__stack">
                {project.stack.slice(0, 3).join(" / ")}
              </span>
              <span className="work-row__year">{project.year}</span>
              <span className="work-row__arrow" aria-hidden="true">
                ↗
              </span>
            </span>
          </Link>
        ))}
      </div>

      <div
        ref={previewRef}
        className="work-preview"
        data-visible={activeProject !== null}
        aria-hidden="true"
      >
        {activeProject?.image ? (
          activeProject.imageDark ? (
            <>
              <img
                src={activeProject.image}
                alt=""
                className="project-shot-light"
              />
              <img
                src={activeProject.imageDark}
                alt=""
                className="project-shot-dark"
              />
            </>
          ) : (
            <img src={activeProject.image} alt="" />
          )
        ) : null}
      </div>
    </>
  );
}
