import type { Metadata, Viewport } from "next";
import "./globals.css";
import AppProviders from "@/components/providers/AppProviders";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "Explore Algeria — Discover Algeria. Experience its beauty.",
    template: "%s · Explore Algeria"
  },
  description:
    "Explore Algeria : plateforme touristique bilingue pour découvrir les destinations, régions, expériences et patrimoine de l'Algérie.",
  applicationName: "Explore Algeria",
  icons: {
    icon: "/favicon.svg"
  },
  keywords: [
    "Algérie",
    "tourisme",
    "voyage",
    "destinations",
    "Sahara",
    "patrimoine",
    "Algeria",
    "tourism",
    "travel"
  ],
  authors: [{ name: "Explore Algeria" }],
  openGraph: {
    title: "Explore Algeria — Discover Algeria. Experience its beauty.",
    description:
      "Découvrez les destinations, régions, expériences et le patrimoine de l'Algérie.",
    type: "website",
    locale: "fr_FR",
    siteName: "Explore Algeria"
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  themeColor: "#123D32",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" dir="ltr">
      <body>
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-beige-light"
          >
            Aller au contenu principal
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
