import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { analyticsConfig } from "@/config/analytics";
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
  other: {
    monetag: "fe18b5b1a27fe845a2ea929524065b55",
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
        <script
          src="https://quge5.com/88/tag.min.js"
          data-zone="320601"
          async
          data-cfasync="false"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(s){s.dataset.zone='12422879',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`,
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(s){s.dataset.zone='12422883',s.src='https://n6wxm.com/vignette.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))`,
          }}
        />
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
