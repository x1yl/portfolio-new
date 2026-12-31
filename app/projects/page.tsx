import type { Metadata } from "next";
import ProjectExplorer from "../components/ProjectExplorer";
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
      <section className="page-hero">
        <div className="band-inner">
          <h1 id="projects-title" className="page-title">
            Projects
          </h1>
          <p className="page-sub">
            Robotics, web apps, and tools I&apos;ve built. Filter by type or open
            a case study.
          </p>
        </div>
      </section>

      <section
        aria-label="Project list"
        className="band"
        style={{ paddingTop: "48px" }}
      >
        <div className="band-inner">
          <ProjectExplorer projects={PROJECTS} />

          <p className="meta-text mt-12">
            More on{" "}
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
