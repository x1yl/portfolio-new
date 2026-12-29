import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import { PROJECTS } from "../lib/projects";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Selected projects by Kevin Zheng: full-stack apps, local-first tools, and a portfolio built from scratch.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <SiteShell>
      <section className="band" aria-labelledby="projects-title">
        <div className="band-inner">
          <div className="band-head border-b border-(--hairline-on-dark) pb-5">
            <h1 id="projects-title" className="display-lg">
              Projects
            </h1>
            <p className="eyebrow">{PROJECTS.length} case studies</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="card-dark flex flex-col overflow-hidden"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Read the ${project.title} case study`}
                  className="shot-frame block rounded-none border-0 border-b border-(--hairline-on-dark)"
                >
                  {project.image ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} screenshot`}
                        width={1440}
                        height={900}
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="project-shot-light aspect-16/10 w-full object-cover"
                      />
                      {project.imageDark ? (
                        <Image
                          src={project.imageDark}
                          alt={project.imageAlt ?? `${project.title} screenshot`}
                          width={1440}
                          height={900}
                          sizes="(min-width: 768px) 45vw, 100vw"
                          className="project-shot-dark aspect-16/10 w-full object-cover"
                        />
                      ) : null}
                    </>
                  ) : (
                    <div className="flex aspect-16/10 w-full items-center justify-center bg-(--canvas-night) p-8">
                      <span className="display-md">{project.title}</span>
                    </div>
                  )}
                </Link>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="display-md leading-tight">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-(--on-primary) no-underline transition-opacity hover:opacity-70"
                      >
                        {project.title}
                      </Link>
                    </h2>
                    <span className="eyebrow shrink-0">{project.year}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-(--on-primary-mute) opacity-80">
                    {project.summary}
                  </p>

                  <p className="eyebrow mt-5">
                    {project.role} · {project.type}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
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
                        className="arrow-link opacity-70"
                      >
                        Live ↗
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="arrow-link opacity-70"
                      >
                        Code ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="eyebrow mt-12">
            More experiments on{" "}
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              GitHub ↗
            </a>
          </p>
        </div>
      </section>
    </SiteShell>
  );
}
