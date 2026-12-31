import type { Metadata } from "next";
import SiteShell from "../components/SiteShell";
import ContactForm from "./ContactForm";
import CopyEmail from "./CopyEmail";
import { SITE } from "../lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Kevin Zheng, mechatronics and robotics student and developer in Brooklyn, New York.",
  alternates: { canonical: "/contact" },
};

const INFO = [
  {
    label: "GitHub",
    value: "github.com/x1yl",
    href: SITE.github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/kevzheng",
    href: SITE.linkedin,
  },
  {
    label: "Location",
    value: "Brooklyn, New York",
    href: null,
  },
];

export default function Contact() {
  return (
    <SiteShell>
      <section className="page-hero" aria-labelledby="contact-title">
        <div className="band-inner">
          <h1 id="contact-title" className="page-title">
            Contact
          </h1>
          <p className="page-sub">
            Email me at{" "}
            <a href={`mailto:${SITE.email}`} className="text-link">
              {SITE.email}
            </a>{" "}
            or use the form below.
          </p>
        </div>
      </section>

      <section className="band band--soft" aria-label="Contact options">
        <div className="band-inner">
          <div className="grid items-start gap-12 md:grid-cols-[320px_minmax(0,1fr)] md:gap-16">
            <div>
              <div className="space-y-7">
                <div>
                  <p className="meta-label">Email</p>
                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={`mailto:${SITE.email}`}
                      className="text-link break-all text-base"
                    >
                      {SITE.email}
                    </a>
                    <CopyEmail />
                  </div>
                </div>

                {INFO.map((item) => (
                  <div key={item.label}>
                    <p className="meta-label">{item.label}</p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-link break-all text-base"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-base font-bold">{item.value}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <ContactForm />
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
