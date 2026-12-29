import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import MusicPlayer from "./components/MusicPlayer";
import { SITE } from "./lib/site";

const ddin = localFont({
  src: "./fonts/D-DIN.woff",
  variable: "--font-d-din",
  weight: "400",
  display: "swap",
  fallback: ["Arial Narrow", "Arial", "Verdana", "sans-serif"],
});

const ddinBold = localFont({
  src: "./fonts/D-DIN-Bold.woff",
  variable: "--font-d-din-bold",
  weight: "700",
  display: "swap",
  fallback: ["Arial Narrow", "Arial", "Verdana", "sans-serif"],
});

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: SITE.url,
  jobTitle: "Mechatronics Student & Developer",
  description: SITE.description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Brooklyn",
    addressRegion: "NY",
    addressCountry: "US",
  },
  affiliation: {
    "@type": "HighSchool",
    name: "Brooklyn Technical High School",
  },
  sameAs: [SITE.github, SITE.linkedin],
  knowsAbout: [
    "Mechatronics",
    "Robotics",
    "Mechanical engineering",
    "CAD",
    "Web development",
    "TypeScript",
    "Next.js",
    "Design systems",
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Kevin Zheng · Mechatronics Student & Developer",
    template: "%s · Kevin Zheng",
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  keywords: [
    "Kevin Zheng",
    "mechatronics",
    "robotics",
    "Brooklyn Technical High School",
    "developer",
    "portfolio",
    "TypeScript",
    "Next.js",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: "Kevin Zheng · Mechatronics Student & Developer",
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kevin Zheng · Mechatronics Student & Developer",
    description: SITE.description,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${ddin.variable} ${ddinBold.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              '(function(){try{var t=localStorage.getItem("kz-theme");var d=t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.dataset.theme=d?"dark":"light";}catch(e){document.documentElement.dataset.theme="dark";}})()',
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body className="antialiased">
        {children}
        <MusicPlayer />
      </body>
    </html>
  );
}
