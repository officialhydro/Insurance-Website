import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { analyticsConfig } from "@/config/analytics";
import { adsConfig } from "@/config/ads";
import { CookieConsentProvider } from "@/components/CookieConsentContext";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { ConsentAwareScripts } from "@/components/ConsentAwareScripts";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/hero-editorial.jpg",
        width: 1200,
        height: 675,
        alt: `${siteConfig.name} editorial publication`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/hero-editorial.jpg"],
  },
  verification: {
    google: analyticsConfig.googleSiteVerification,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    contactPoint: {
      "@type": "ContactPoint",
      email: siteConfig.editorialEmail,
      contactType: "editorial",
    },
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <head>
        {/* 1. Popunder Ad — placed inside <head> immediately before </head>; disabled by default */}
        {adsConfig.network.popunder.enabled && (
          <script async data-cfasync="false" src={adsConfig.network.popunder.src} />
        )}
      </head>
      <body className="min-h-full flex flex-col bg-white text-[#1e242b]">
        <JsonLd data={organizationJsonLd} />
        <CookieConsentProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieConsentBanner />
          <ConsentAwareScripts />
        </CookieConsentProvider>
      </body>
    </html>
  );
}
