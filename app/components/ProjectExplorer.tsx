"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "../lib/projects";

const FILTERS = ["All", "Hardware", "Web", "Tools"] as const;

export default function ProjectExplorer({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");

  const visible = useMemo(
    () =>
      filter === "All"
        ? projects
        : projects.filter((project) => project.discipline === filter),
    [filter, projects],
  );

  const countFor = (name: (typeof FILTERS)[number]) =>
    name === "All"
      ? projects.length
      : projects.filter((project) => project.discipline === name).length;

  return (
    <div>
      <div className="project-filters" role="group" aria-label="Filter projects">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            className="filter-btn"
            data-active={filter === name}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
            <span className="filter-count">{countFor(name)}</span>
          </button>
        ))}
      </div>

      <div className="project-grid">
        {visible.map((project) => (
          <article
            key={project.slug}
            className="project-card"
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              event.currentTarget.style.setProperty(
                "--mx",
                `${event.clientX - rect.left}px`,
              );
              event.currentTarget.style.setProperty(
                "--my",
                `${event.clientY - rect.top}px`,
              );
            }}
          >
            <Link
              href={`/projects/${project.slug}`}
              aria-label={`Read the ${project.title} case study`}
              className="project-card__media block"
            >
              {project.image ? (
                project.imageDark ? (
                  <>
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} screenshot`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="project-shot-light"
                    />
                    <Image
                      src={project.imageDark}
                      alt={project.imageAlt ?? `${project.title} screenshot`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 768px) 46vw, 100vw"
                      className="project-shot-dark"
                    />
                  </>
                ) : (
                  <Image
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} screenshot`}
                    width={1440}
                    height={900}
                    sizes="(min-width: 768px) 46vw, 100vw"
                  />
                )
              ) : (
                <div className="flex aspect-16/10 w-full items-center justify-center bg-(--canvas-night)">
                  <span className="display-md">{project.title}</span>
                </div>
              )}
            </Link>

            <div className="project-card__body">
              <div className="project-card__top">
                <span className="meta-text">{project.discipline}</span>
                <span className="meta-text">{project.year}</span>
              </div>
              <h2 className="project-card__title">
                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
              </h2>
              <p className="project-card__summary">{project.summary}</p>
              <p className="meta-text">
                {project.role} · {project.type}
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                {project.stack.slice(0, 4).map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
              <div className="project-card__foot">
                <Link
                  href={`/projects/${project.slug}`}
                  className="arrow-link"
                >
                  Case study →
                </Link>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link opacity-65"
                  >
                    Live ↗
                  </a>
                )}
                {project.repo && (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="arrow-link opacity-65"
                  >
                    Code ↗
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
