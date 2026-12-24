import { GoogleAnalytics } from "@next/third-parties/google";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.wenautoworx.com"),

  title: {
    default: "Wen Autoworx | Auto Repair & Diagnostics in Gardena, CA",
    template: "%s | Wen Autoworx",
  },

  description:
    "Wen Autoworx provides auto repair, engine diagnostics, maintenance, and vehicle repairs in Gardena, CA. Contact us at (310) 216-8824.",

  applicationName: "Wen Autoworx",

  keywords: [
    "Wen Autoworx",
    "auto repair Gardena",
    "mechanic Gardena CA",
    "auto maintenance Gardena",
    "engine diagnostics Gardena",
    "oil change Gardena",
    "auto repair Carson",
    "South Bay auto repair",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "Wen Autoworx | Auto Repair in Gardena, CA",
    description:
      "Automotive repair, diagnostics, and maintenance in Gardena, California.",
    url: "https://www.wenautoworx.com",
    siteName: "Wen Autoworx",
    locale: "en_US",
    type: "website",
    images: [
  {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Wen Autoworx",
  },
],
  },

  twitter: {
    card: "summary",
    title: "Wen Autoworx | Auto Repair in Gardena, CA",
    description:
      "Automotive repair, diagnostics, and maintenance in Gardena, California.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  name: "Wen Autoworx",
  url: "https://www.wenautoworx.com",
  logo: "https://www.wenautoworx.com/logo.png",
  image: "https://www.wenautoworx.com/logo.png",
  telephone: "+1-310-216-8824",
  address: {
    "@type": "PostalAddress",
    streetAddress: "18928 S Broadway",
    addressLocality: "Gardena",
    addressRegion: "CA",
    postalCode: "90248",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.instagram.com/wen_autoworx/",
    "https://www.tiktok.com/@wenautoworx",
    "https://www.facebook.com/p/Wenautoworx-100063481872838/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
        <GoogleAnalytics gaId="G-N1BHZTE31B" />
      </body>
    </html>
  );
}
