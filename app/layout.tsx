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
    default: "Wen Autoworx | Auto Repair & Maintenance in Gardena, CA",
    template: "%s | Wen Autoworx",
  },
  description:
    "Looking for reliable auto repair in Gardena, CA? Wen Autoworx provides automotive diagnostics, engine repair, oil changes, maintenance, and general vehicle repairs.",
  applicationName: "Wen Autoworx",
  keywords: [
    "Wen Autoworx",
    "auto repair Gardena",
    "mechanic Gardena CA",
    "auto maintenance Gardena",
    "engine diagnostics",
    "oil change Gardena",
    "auto repair Carson",
  ],
  openGraph: {
    title: "Wen Autoworx | Auto Repair in Gardena, CA",
    description:
      "Hands-on automotive repair, diagnostics, and maintenance in Gardena, California.",
    siteName: "Wen Autoworx",
    locale: "en_US",
    type: "website",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
