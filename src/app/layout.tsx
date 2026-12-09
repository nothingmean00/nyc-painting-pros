import type { Metadata, Viewport } from "next";
import { Inter, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PublicRouteChrome } from "@/components/PublicRouteChrome";
import { AcquisitionCapture } from "@/components/AcquisitionCapture";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { localBusiness, websiteSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const display = DM_Serif_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Residential & Commercial Painters in NYC`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "painters NYC",
    "NYC painting company",
    "interior painters New York",
    "exterior painters NYC",
    "commercial painting NYC",
    "house painters Manhattan",
    "apartment painters Brooklyn",
    "cabinet refinishing NYC",
    "wallpaper installers NYC",
    "limewash painters NYC",
    "decorative wall finishes NYC",
    "property management painting NYC",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — Painting for Homes, Buildings & Businesses`,
    description: site.description,
    images: [{ url: "/og-positioning.png", width: 1200, height: 630, alt: `${site.name} — Painting for homes, buildings and businesses.` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — Painting for Homes, Buildings & Businesses`,
    description: site.description,
    images: ["/og-positioning.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-video-preview": -1 },
  },
  category: "Home Services",
};

export const viewport: Viewport = {
  themeColor: "#243c50",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${display.variable}`}>
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-none focus:bg-white focus:px-5 focus:py-3 focus:text-black focus:shadow-lg">Skip to content</a>
        <JsonLd data={[localBusiness(), websiteSchema()]} />
        <PublicRouteChrome>
          <AcquisitionCapture />
          <Header />
        </PublicRouteChrome>
        <main id="main-content" tabIndex={-1}>{children}</main>
        <PublicRouteChrome>
          <Footer />
        </PublicRouteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
