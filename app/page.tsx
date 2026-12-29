import Link from "next/link";
import SiteShell from "./components/SiteShell";
import Signature from "./components/Signature";
import { FEATURED_PROJECTS } from "./lib/projects";
import { SITE } from "./lib/site";

export default function Home() {
  const tagline = `${SITE.role} in Brooklyn, New York.`;

  return (
    <SiteShell animateNav>
      <section className="hero-band" aria-labelledby="hero-title">
        <div className="hero-inner">
          <h1 id="hero-title" className="sr-only">
            Kevin Zheng, mechatronics student and developer
          </h1>
          <div className="w-full max-w-2xl">
            <Signature />
          </div>

          <p
            className="lead body-lg max-w-2xl text-balance animate-fade-up"
            style={{ animationDelay: "0.25s" }}
          >
            {tagline}
          </p>

          <p className="eyebrow animate-fade-up" style={{ animationDelay: "0.4s" }}>
            {SITE.availability}
          </p>

          <div
            className="mt-4 flex flex-col items-center gap-5 animate-fade-up sm:flex-row sm:gap-8"
            style={{ animationDelay: "0.55s" }}
          >
            <a href={SITE.resumePdf} download className="btn-ghost">
              Résumé ↓
            </a>
            <a href="#work" className="arrow-link">
              Selected work ↓
            </a>
          </div>
        </div>
      </section>

      <section
        id="work"
        aria-labelledby="selected-work"
        className="band scroll-mt-0"
      >
        <div className="band-inner">
          <div className="band-head border-b border-(--hairline-on-dark) pb-5">
            <h2 id="selected-work" className="display-lg">
              Selected work
            </h2>
            <Link href="/projects" className="btn-ghost btn-ghost-sm">
              All projects →
            </Link>
          </div>

          <ul>
            {FEATURED_PROJECTS.map((project, i) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="list-row group md:grid-cols-[4rem_minmax(0,1fr)_auto] md:items-baseline md:gap-6"
                >
                  <span className="eyebrow">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="display-md block transition-transform duration-200 group-hover:translate-x-1">
                      {project.title}
                    </span>
                    <span className="mt-2 block max-w-2xl text-base leading-relaxed text-(--on-primary-mute) opacity-80">
                      {project.summary}
                    </span>
                  </span>
                  <span className="eyebrow md:text-right">{project.year}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Link href="/about" className="arrow-link">
              More about me →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
