import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "./components/SiteShell";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <SiteShell>
      <section className="band" aria-labelledby="notfound-title">
        <div className="band-inner flex flex-col items-center gap-5 py-16 text-center">
          <p className="meta-text">404</p>
          <h1 id="notfound-title" className="display-lg max-w-[18ch]">
            Page not found.
          </h1>
          <p className="body-lg max-w-xl text-(--on-primary-mute) opacity-85">
            The link may be out of date, or the page moved somewhere else.
          </p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-6">
            <Link href="/" className="btn-ghost">
              Back home
            </Link>
            <Link href="/projects" className="arrow-link">
              Browse projects →
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
