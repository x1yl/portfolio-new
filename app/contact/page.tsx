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
  {
    label: "Response time",
    value: "24–48 hours",
    href: null,
  },
];

export default function Contact() {
  return (
    <SiteShell>
      <section className="band band--soft" aria-labelledby="contact-title">
        <div className="band-inner">
          <div className="band-head border-b border-(--hairline-on-dark) pb-5">
            <h1 id="contact-title" className="display-lg">
              Contact
            </h1>
            <p className="eyebrow">Response within 24–48 hours</p>
          </div>
          <div className="grid items-start gap-12 md:grid-cols-[320px_minmax(0,1fr)] md:gap-16">
          <div>
            <p className="eyebrow mb-6">Direct</p>

            <div className="space-y-7">
              <div>
                <p className="eyebrow mb-2">Email</p>
                <div className="flex flex-wrap items-center gap-4">
                  <a href={`mailto:${SITE.email}`} className="text-link break-all text-base">
                    {SITE.email}
                  </a>
                  <CopyEmail />
                </div>
              </div>

              {INFO.map((item) => (
                <div key={item.label}>
                  <p className="eyebrow mb-2">{item.label}</p>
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
                    <p className="text-base font-bold uppercase tracking-[0.4px]">
                      {item.value}
                    </p>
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
