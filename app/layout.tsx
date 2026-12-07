import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://futuremk.com"),
  title: "Future MK Photos — Team Headshots & Corporate Events in Dallas–Fort Worth",
  description:
    "Corporate headshots photographed at your office anywhere in Dallas–Fort Worth. Published team pricing, and retouching included free on every headshot. Corporate events and brand content by Future MK Photos, Richardson TX.",
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: {
    type: "website",
    title: "Future MK Photos — Team Headshots, Retouched Free",
    description: "Your whole team's headshots, done at your office. Retouching included free. Dallas–Fort Worth.",
    images: ["https://futuremk.com/assets-redesign/img/og-image.jpg"],
    url: "https://futuremk.com/",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;600;700&family=Fraunces:ital,opsz,wght@0,9..144@500;1,9..144@400;1,9..144@500&family=Oswald:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets-redesign/css/site.css" />
        <link rel="stylesheet" href="/css/motion.css" />
      </head>
      <body>
        <div className="grain" aria-hidden="true"></div>
        <Header />
        {children}
        <Footer />
        <script src="/assets-redesign/js/site.js" defer></script>
        <script src="/js/motion.js" defer></script>
      </body>
    </html>
  );
}
