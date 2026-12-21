import type { Metadata, Viewport } from "next";
import { Big_Shoulders, Literata } from "next/font/google";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/constants";

// Condensed display face for headlines, echoing the cover's stencil lettering.
const bigShoulders = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  // Next has no metrics for this family, so it can't size a fallback;
  // the CSS stacks fall back to Arial Narrow instead.
  adjustFontFallback: false,
});

// Text face built for long-form reading on screens.
const literata = Literata({
  variable: "--font-literata",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  display: "swap",
});

// metadataBase (from NEXT_PUBLIC_SITE_URL) is what
// lets Next resolve the relative OG image path to an absolute URL, which
// social platforms require.

// Kept under ~155 characters so search results show it whole.
const description =
  "Lt Col Sanjeev Malik: Army doctor, Special Forces veteran and gold medallist for India. Author of The Graphene Mentality, a guide to mental resilience.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Graphene Mentality | Lt Col Sanjeev Malik",
    template: "%s | Lt Col Sanjeev Malik",
  },
  description,
  openGraph: {
    type: "website",
    siteName: "The Graphene Mentality",
    title: "The Graphene Mentality | Lt Col Sanjeev Malik",
    description,
    url: SITE_URL,
    images: [{ url: "/images/book_cover_flat.jpg", width: 646, height: 1000, alt: "The Graphene Mentality book cover" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Graphene Mentality | Lt Col Sanjeev Malik",
    description,
    images: ["/images/book_cover_flat.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f4f1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bigShoulders.variable} ${literata.variable}`}>
      <body suppressHydrationWarning className="antialiased flex flex-col min-h-screen">
        <a
          href="#main"
          className="ui sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-sheet focus:px-4 focus:py-2 focus:text-graphite"
        >
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
