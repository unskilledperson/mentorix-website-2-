import type { Metadata } from "next";
import { Lexend, Newsreader, Source_Sans_3 } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MentorixAdvisorWidget } from "@/components/MentorixAdvisorWidget";
import { DEFAULT_THEME, THEME_OPTIONS } from "@/lib/themes";
import { siteConfig } from "@/data/site";

const VALID_THEME_IDS = THEME_OPTIONS.map((opt) => opt.id);
const THEME_INIT_SCRIPT = `(function(){try{var k='mentorix-theme-id';var v=localStorage.getItem(k);var allowed=${JSON.stringify(
  VALID_THEME_IDS
)};if(v&&allowed.indexOf(v)!==-1){document.documentElement.setAttribute('data-theme',v);}}catch(e){}})();`;

const ORGANIZATION_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: siteConfig.name,
  url: siteConfig.url,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  description: siteConfig.positioning,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office No. 102, Block No. 1, Office Land Building, Al Karama",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  sameAs: siteConfig.socialLinks
    .map((s) => s.href)
    .filter((href) => Boolean(href) && href.startsWith("http")),
});

const lexend = Lexend({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-lexend",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-newsreader",
  display: "swap",
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline} | Dubai, UAE`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.positioning,
  metadataBase: new URL(siteConfig.url),
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.positioning,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: "en_AE",
    type: "website",
    images: ["/images/heroes/hero-services.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.positioning,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      suppressHydrationWarning
      className={`${lexend.variable} ${newsreader.variable} ${sourceSans.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ORGANIZATION_JSON_LD }}
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--t-page-bg)] text-[var(--t-ink)]">
        <ThemeProvider>
          <SmoothScrollProvider />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--t-dark-band)] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <MentorixAdvisorWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
