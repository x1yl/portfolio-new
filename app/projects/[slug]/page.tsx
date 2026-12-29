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
        <header className="band band--tight">
          <div className="band-inner">
            <p className="eyebrow mb-3">
              <Link href="/projects" className="text-(--on-primary) no-underline hover:underline">
                Projects
              </Link>{" "}
              / {project.type}
            </p>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <h1 className="display-lg">{project.title}</h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-(--on-primary-mute) opacity-85">
                  {project.summary}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost btn-ghost-sm"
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
            </div>
          </div>
        </header>

        <section className="band band--tight band--soft" aria-label="Project details">
          <div className="band-inner">
            <dl className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-4">
              <div>
                <dt className="eyebrow mb-2">Role</dt>
                <dd className="text-base font-bold uppercase tracking-[0.4px]">
                  {project.role}
                </dd>
              </div>
              <div>
                <dt className="eyebrow mb-2">Timeline</dt>
                <dd className="text-base font-bold uppercase tracking-[0.4px]">
                  {project.year}
                </dd>
              </div>
              <div>
                <dt className="eyebrow mb-2">Type</dt>
                <dd className="text-base font-bold uppercase tracking-[0.4px]">
                  {project.type}
                </dd>
              </div>
              <div>
                <dt className="eyebrow mb-2">Stack</dt>
                <dd className="text-base font-bold uppercase tracking-[0.4px]">
                  {project.stack.slice(0, 2).join(", ")}
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="band band--tight" aria-label="Project screenshot">
          <div className="band-inner">
            {project.image ? (
              <figure>
                <div className="shot-frame">
                  <div className="flex items-center gap-2 border-b border-(--hairline-on-dark) bg-(--canvas-night) px-4 py-3">
                    <span className="h-2.5 w-2.5 rounded-full border border-(--hairline-on-dark)" />
                    <span className="h-2.5 w-2.5 rounded-full border border-(--hairline-on-dark)" />
                    <span className="h-2.5 w-2.5 rounded-full border border-(--hairline-on-dark)" />
                    <span className="eyebrow ml-2 truncate">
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
                <figcaption className="eyebrow mt-3">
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
                <p className="eyebrow mb-2">Case study</p>
                <p className="display-md">{project.title}</p>
                <p className="eyebrow mt-3">{project.stack.join(" · ")}</p>
              </div>
            )}
          </div>
        </section>

        <section className="band band--tight band--soft" aria-label="Case study">
          <div className="band-inner space-y-12">
            {project.sections.map((section, i) => (
              <section
                key={section.heading}
                className="grid gap-4 border-b border-(--hairline-on-dark) pb-12 last:border-b-0 last:pb-0 md:grid-cols-[240px_minmax(0,1fr)] md:gap-12"
              >
                <div>
                  <p className="eyebrow mb-2">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h2 className="display-md">{section.heading}</h2>
                </div>
                <div className="max-w-3xl">
                  {section.paragraphs?.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="body-lg mb-4 text-(--on-primary-mute) opacity-85 last:mb-0"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets && (
                    <ul className="space-y-3">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-4 text-base leading-relaxed text-(--on-primary-mute) opacity-85"
                        >
                          <span
                            aria-hidden
                            className="mt-[0.65em] h-1.5 w-1.5 shrink-0 bg-(--on-primary)"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="band band--tight" aria-label="Project navigation">
          <div className="band-inner">
            <div className="flex flex-wrap items-center gap-6 border-b border-(--hairline-on-dark) pb-8">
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
              <Link href="/projects" className="arrow-link ml-auto">
                ← All projects
              </Link>
            </div>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="group mt-8 flex items-center justify-between gap-4 border border-(--hairline-on-dark) bg-(--canvas-night-soft) p-6 no-underline transition-colors hover:border-(--on-primary)"
            >
              <span>
                <span className="eyebrow block">Next project</span>
                <span className="display-md mt-2 block text-(--on-primary)">
                  {nextProject.title}
                </span>
              </span>
              <span
                aria-hidden
                className="text-2xl text-(--on-primary) transition-transform group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </section>
      </article>
    </SiteShell>
  );
}
