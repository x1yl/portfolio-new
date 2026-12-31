import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "../../components/SiteShell";
import { getProject, PROJECTS } from "../../lib/projects";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: `${project.title} · Kevin Zheng`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      images: project.image
        ? [
            {
              url: project.image,
              width: 1440,
              height: 900,
              alt: project.imageAlt ?? `${project.title} screenshot`,
            },
          ]
        : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const hostname = project.live
    ? new URL(project.live).hostname.replace(/^www\./, "")
    : null;

  return (
    <SiteShell>
      <article>
        <header className="case-hero">
          <div className="band-inner">
            <p className="case-breadcrumb">
              <Link href="/projects">Projects</Link>
              <span aria-hidden="true">/</span>
              {project.type}
            </p>
            <h1 className="case-title">{project.title}</h1>
            <p className="case-summary">{project.summary}</p>
            <div className="case-actions">
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-solid"
                >
                  Visit live site ↗
                </a>
              )}
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="arrow-link"
                >
                  View code ↗
                </a>
              )}
            </div>

            <dl className="case-meta">
              <div>
                <dt className="case-meta__label">Role</dt>
                <dd className="case-meta__value">{project.role}</dd>
              </div>
              <div>
                <dt className="case-meta__label">Timeline</dt>
                <dd className="case-meta__value">{project.year}</dd>
              </div>
              <div>
                <dt className="case-meta__label">Type</dt>
                <dd className="case-meta__value">{project.type}</dd>
              </div>
              <div>
                <dt className="case-meta__label">Stack</dt>
                <dd className="case-meta__value">
                  {project.stack.join(", ")}
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <section className="case-shot-band" aria-label="Project screenshot">
          <div className="band-inner">
            {project.image ? (
              <figure>
                <div className="shot-frame case-shot">
                  <div className="flex items-center gap-2 border-b border-(--hairline-on-dark) bg-(--canvas-night) px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full border border-(--hairline-on-dark)" />
                    <span className="h-2.5 w-2.5 rounded-full border border-(--hairline-on-dark)" />
                    <span className="h-2.5 w-2.5 rounded-full border border-(--hairline-on-dark)" />
                    <span className="meta-text ml-2 truncate">
                      {hostname ?? project.title}
                    </span>
                  </div>
                  {project.imageDark ? (
                    <>
                      <Image
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} screenshot`}
                        width={1440}
                        height={900}
                        sizes="(min-width: 1280px) 1232px, 100vw"
                        className="project-shot-light w-full"
                        priority
                      />
                      <Image
                        src={project.imageDark}
                        alt={project.imageAlt ?? `${project.title} screenshot`}
                        width={1440}
                        height={900}
                        sizes="(min-width: 1280px) 1232px, 100vw"
                        className="project-shot-dark w-full"
                        priority
                      />
                    </>
                  ) : (
                    <Image
                      src={project.image}
                      alt={project.imageAlt ?? `${project.title} screenshot`}
                      width={1440}
                      height={900}
                      sizes="(min-width: 1280px) 1232px, 100vw"
                      className="w-full"
                      priority
                    />
                  )}
                </div>
                <figcaption className="meta-text mt-3">
                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-link"
                    >
                      Live view · {hostname} ↗
                    </a>
                  ) : (
                    project.title
                  )}
                </figcaption>
              </figure>
            ) : (
              <div className="card-dark flex min-h-48 flex-col items-center justify-center p-10 text-center">
                <p className="meta-text mb-2">Case study</p>
                <p className="display-md">{project.title}</p>
                <p className="meta-text mt-3">{project.stack.join(" · ")}</p>
              </div>
            )}
          </div>
        </section>

        <section className="band band--soft" aria-label="Case study">
          <div className="band-inner">
            {project.sections.map((section) => (
              <section key={section.heading} className="case-section">
                <div>
                  <h2 className="case-section__title">{section.heading}</h2>
                </div>
                <div className="case-section__content">
                  {section.paragraphs?.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="case-bullets">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="band" aria-label="Project navigation">
          <div className="band-inner">
            <div
              className="case-actions"
              style={{
                justifyContent: "space-between",
                marginBottom: "40px",
                paddingBottom: "32px",
                borderBottom: "1px solid var(--hairline-on-dark)",
              }}
            >
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                >
                  View code ↗
                </a>
              )}
              <Link href="/projects" className="arrow-link">
                ← All projects
              </Link>
            </div>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="case-next"
            >
              <span>
                <span className="meta-text block">Next project</span>
                <span className="case-next__title">{nextProject.title}</span>
              </span>
              <span className="case-next__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
