import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Eloi Charly — Développeur Full Stack PHP Symfony Next.js",
    template: "%s | Eloi Charly",
  },
  description:
    "Développeur PHP Full Stack avec 4+ ans d'expérience. Spécialisé en Symfony, Laravel, API Platform et Next.js. Disponible en télétravail — Antananarivo, Madagascar.",
  keywords: [
    "développeur PHP",
    "Symfony",
    "Laravel",
    "Next.js",
    "React",
    "API Platform",
    "Full Stack",
    "Madagascar",
    "télétravail",
    "freelance",
  ],
  authors: [{ name: "Eloi Charly RANDRIAMIHAINGO" }],
  creator: "Eloi Charly RANDRIAMIHAINGO",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: SITE_URL,
    title: "Eloi Charly — Développeur Full Stack PHP Symfony Next.js",
    description:
      "Développeur PHP Full Stack avec 4+ ans d'expérience. Symfony, Laravel, API Platform, Next.js. Disponible en télétravail.",
    siteName: "Eloi Charly Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Eloi Charly — Développeur Full Stack PHP Symfony Next.js",
    description:
      "Développeur PHP Full Stack avec 4+ ans d'expérience. Symfony, Laravel, API Platform, Next.js.",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#fafafa',
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "RANDRIAMIHAINGO Herinandrianina Eloi Charly",
  jobTitle: "Développeur PHP Full Stack",
  url: SITE_URL,
  email: "nandry556@gmail.com",
  sameAs: [
    "https://github.com/eloi-charly01",
    "https://linkedin.com/in/eloi-charly",
  ],
  knowsAbout: ["PHP", "Symfony", "Laravel", "React", "Next.js", "MySQL", "API Platform"],
  address: {
    "@type": "PostalAddress",
    addressLocality: "Antananarivo",
    addressCountry: "MG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={inter.variable}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:px-4 focus:py-2 focus:rounded-md focus:bg-foreground focus:text-white focus:text-sm focus:font-medium"
        >
          Aller au contenu principal
        </a>
        {children}
        {process.env.VERCEL && (
          <>
            <Analytics />
            <SpeedInsights />
          </>
        )}
      </body>
    </html>
  );
}

