import type { Metadata } from "next";
import { Providers } from "@/components/Providers";
import { ThemeToggle } from "@/components/ThemeToggle";
import { siteUrl } from "@/lib/site";
import { profile } from "../../content/profile";
import "./globals.css";

const title = `${profile.name} | ${profile.headline}`;
const description = `Ask about ${profile.name}'s projects, skills and experience. Third-year AI & ML student at VIT Pune, available for an internship.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: { title, description, type: "profile", url: "/", siteName: profile.name },
  twitter: { card: "summary_large_image", title, description },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.headline,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Pune", addressRegion: "Maharashtra", addressCountry: "IN" },
  affiliation: { "@type": "CollegeOrUniversity", name: "VIT, Pune" },
  sameAs: profile.links.map((l) => l.url),
};

// Dark is the default. A saved light choice is applied before the first paint, so the page does not flash.
const themeScript = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.remove("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }} />
        <Providers>
          <ThemeToggle />
          {children}
        </Providers>
      </body>
    </html>
  );
}
