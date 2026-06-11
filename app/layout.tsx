import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://thenarrativesmedia.com"),
  title: {
    default: "The Narratives Media | Strategic Communications & Narrative Intelligence",
    template: "%s | The Narratives Media",
  },
  description:
    "The Narratives Media is a strategic communications and narrative intelligence company helping governments, public institutions, political organizations and brands shape public conversations through influencer marketing, digital media and large-scale audience engagement.",
  keywords: [
    "strategic communications India",
    "influencer marketing agency",
    "government communication",
    "political communication",
    "narrative strategy",
    "digital public relations",
    "election campaign management",
    "tourism promotion campaigns",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "The Narratives Media",
    title: "The Narratives Media | Building Narratives. Driving Influence. Delivering Impact.",
    description:
      "Strategic influencer marketing, public communication and audience engagement solutions for governments, institutions and brands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Narratives Media",
    description:
      "Strategic Communications & Narrative Intelligence for Governments, Institutions and Brands.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-gold-500 focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-navy-950"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
