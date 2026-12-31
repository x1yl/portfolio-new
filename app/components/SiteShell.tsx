"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Menu } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import LocalTime from "./LocalTime";
import { SITE } from "../lib/site";

const LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Résumé", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export default function SiteShell({
  children,
  animateNav = false,
}: {
  children: React.ReactNode;
  animateNav?: boolean;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <main className="relative">
      <div
        ref={progressRef}
        className="scroll-progress"
        aria-hidden="true"
      />
      <a
        href="#main-content"
        className="sr-only z-50 rounded-xs bg-(--on-primary) px-4 py-2 text-sm font-bold text-(--canvas-night) focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <header
        className={`site-header print:hidden ${scrolled ? "scrolled" : ""}`}
      >
        <Link
          href="/"
          className={`nav-brand ${animateNav ? "animate-cascade" : ""}`}
          style={animateNav ? { animationDelay: "0.1s" } : undefined}
        >
          Kevin Zheng
        </Link>
        <div className="flex items-center gap-3">
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-8 md:flex"
          >
            {LINKS.map((item, i) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`nav-link ${animateNav ? "animate-cascade" : ""}`}
                style={
                  animateNav
                    ? { animationDelay: `${0.2 + i * 0.1}s` }
                    : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-(--on-primary) bg-transparent text-(--on-primary) transition-colors hover:bg-(--on-primary) hover:text-(--canvas-night) md:hidden"
              >
                <Menu className="h-5 w-5" strokeWidth={1.75} />
              </button>
            </SheetTrigger>
            <SheetContent className="w-72">
              <SheetTitle className="sr-only">Site menu</SheetTitle>
              <SheetDescription className="sr-only">
                Links to the main pages of Kevin Zheng&apos;s portfolio.
              </SheetDescription>
              <div className="pt-4">
                <p className="meta-text mb-8">Menu</p>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-2"
                >
                  {LINKS.map((item) => (
                    <SheetClose key={item.href} asChild>
                      <Link
                        href={item.href}
                        className="display-md border-b border-(--hairline-on-dark) py-4 text-(--on-primary) no-underline transition-opacity hover:opacity-60"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <div id="main-content" className="relative z-10">
        {children}
      </div>

      <footer className="site-footer relative z-10 print:hidden">
        <div className="footer-inner">
          <div className="footer-top">
            <div className="footer-brand">
              <Link className="footer-brand-link" href="/">
                Kevin Zheng
              </Link>
              <p className="footer-tagline">
                Mechatronics student &amp; developer, building across hardware and
                software.
              </p>
            </div>
            <nav aria-label="Footer" className="footer-links">
              <Link href="/projects">Projects</Link>
              <Link href="/about">About</Link>
              <Link href="/resume">Résumé</Link>
              <Link href="/contact">Contact</Link>
              <a href={SITE.github} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={`mailto:${SITE.email}`}>Email</a>
            </nav>
          </div>
          <div className="footer-legal">
            <span>
              © {new Date().getFullYear()} Kevin Zheng · kevinzheng.fyi · Brooklyn,
              NY · <LocalTime />
            </span>
            <span>{SITE.availability}</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
