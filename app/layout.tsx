import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import { STUDIO } from "@/lib/site";

const archivo = localFont({
  src: [
    { path: "./fonts/archivo.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/archivo-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

export const metadata: Metadata = {
  metadataBase: new URL(STUDIO.url),
  title: {
    default: "Future MK Photos | Team Headshots and Corporate Events, Dallas-Fort Worth",
    template: "%s | Future MK Photos",
  },
  description:
    "Corporate headshots photographed at your office anywhere in Dallas-Fort Worth, with published team pricing and retouching included free. Corporate events, brand content, weddings and portraits by Future MK Photos, Richardson TX.",
  openGraph: {
    type: "website",
    siteName: "Future MK Photos",
    images: ["/img/og.jpg"],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0f0e0c",
  width: "device-width",
  initialScale: 1,
};

const ld = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: STUDIO.name,
  url: STUDIO.url,
  email: STUDIO.email,
  telephone: "+1-469-974-7444",
  image: `${STUDIO.url}/img/og.jpg`,
  founder: { "@type": "Person", name: STUDIO.lead },
  foundingDate: String(STUDIO.since),
  address: { "@type": "PostalAddress", addressLocality: "Richardson", addressRegion: "TX", addressCountry: "US" },
  areaServed: "Dallas-Fort Worth, Texas",
  sameAs: [STUDIO.instagram, STUDIO.galleries],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={archivo.variable}>
      <head>
        {/* mark JS before paint so reveal states never flash */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <div className="grain" aria-hidden="true" />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Motion />
      </body>
    </html>
  );
}
