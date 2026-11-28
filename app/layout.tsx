import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/common/FloatingWhatsApp";
import { CookieBanner } from "@/components/common/CookieBanner";
import { ConsentScript } from "@/components/common/ConsentScript";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Hypnocis Media – Digital Marketing & Web Agency",
    template: "%s | Hypnocis Media",
  },
  description:
    "Turn attention into loyal customers. Beautiful websites, Meta ads, SEO, performance marketing, and AI automation.",
  keywords: [
    "digital marketing agency",
    "web development",
    "meta ads",
    "performance marketing",
    "SEO agency",
    "WhatsApp automation",
    "Hypnocis Media",
  ],
  authors: [{ name: "Hypnocis Media" }],
  creator: "Hypnocis Media",
  publisher: "Hypnocis Media",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: "Hypnocis Media – Digital Marketing & Web Agency",
    description:
      "Turn attention into loyal customers. Beautiful websites, Meta ads, SEO, performance marketing, and AI automation.",
    siteName: "Hypnocis Media",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hypnocis Media",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hypnocis Media – Digital Marketing & Web Agency",
    description:
      "Turn attention into loyal customers. Beautiful websites, Meta ads, SEO, performance marketing, and AI automation.",
    images: ["/og-image.png"],
    creator: "[@TWITTER_HANDLE]",
  },
  icons: {
    icon: [
      { url: "/icons/favicon.ico" },
      { url: "/icons/favicon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Corporation",
  name: "Hypnocis Media",
  legalName: "Hypnocis Ventures Pvt. Ltd.",
  url: siteUrl,
  logo: `${siteUrl}/icons/logo-mark.svg`,
  image: `${siteUrl}/og-image.png`,
  description:
    "Digital marketing agency specializing in web engineering, performance marketing, Meta ads, SEO, and AI automation.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "124, Palampur 2231, Aima",
    addressLocality: "Palampur",
    addressRegion: "Himachal Pradesh",
    postalCode: "176061",
    addressCountry: "IN",
  },
  telephone: "+91 80919 55857",
  email: "hypnocismedia@gmail.com",
  parentOrganization: {
    "@type": "Corporation",
    name: "Hypnocis Ventures Pvt. Ltd.",
    legalName: "Hypnocis Ventures Pvt. Ltd.",
  },
  sameAs: [
    "https://www.instagram.com/hypnocismedia",
    "https://www.linkedin.com/company/hypnocismedia/home/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#F5F9FF] text-[#0F2342] antialiased selection:bg-[#14B8A6]/20 selection:text-[#0F2342] relative">
        {children}
        {/* Global Floating & Compliance Elements */}
        <ConsentScript />
        <AnalyticsScripts />
        <FloatingWhatsApp />
        <CookieBanner />
      </body>
    </html>
  );
}
