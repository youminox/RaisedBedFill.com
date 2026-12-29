import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import {
  ADSENSE_CLIENT,
  GSC_VERIFICATION,
  SITE_NAME,
  SITE_URL,
  organizationLd,
} from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import RaisedBedFillChatWidget from "@/components/RaisedBedFillChatWidget";
import { JsonLd } from "@/components/Breadcrumbs";
import AmazonClickTracker from "./AmazonClickTracker";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "RaisedBedFill.com: Raised Bed Soil Calculator, Bag vs. Bulk Cost & Gear Guides",
    template: "%s",
  },
  description:
    "Calculate exact cubic feet, cubic yards, and bag counts from your raised bed's interior dimensions and fill depth. Compare bagged soil vs. bulk delivery costs plus US gear reviews.",
  applicationName: SITE_NAME,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: SITE_NAME,
    url: `${SITE_URL}/`,
  },
  twitter: { card: "summary_large_image" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  verification: { google: GSC_VERIFICATION },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#1d6b42",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US" className={`${outfit.variable} ${inter.variable}`}>
      <head>
        <Script
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="antialiased selection:bg-[#7cc643] selection:text-[#112119]">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                "@id": `${SITE_URL}/#website`,
                url: `${SITE_URL}/`,
                name: SITE_NAME,
                inLanguage: "en-US",
                publisher: { "@id": `${SITE_URL}/#org` },
              },
              organizationLd,
            ],
          }}
        />
        <Header />
        <main>{children}</main>
        <Footer />
        <RaisedBedFillChatWidget />
        <SmoothScroll />
              <AmazonClickTracker />
      </body>
    </html>
  );
}
