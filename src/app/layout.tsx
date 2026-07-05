import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Atlanta Medical Aesthetics | Angela Herrington, FNP-C",
  description:
    "Board-certified Family Nurse Practitioner with 14+ years of aesthetic experience. Allergan Top 500 Award winner and Georgia's #1 Jeuveau provider. Expert Botox, fillers, Kybella, and sculpting — Midtown and Beltline/Inman Park.",
  keywords: [
    "medical aesthetics Atlanta",
    "Botox Atlanta",
    "dermal fillers Atlanta",
    "med spa Atlanta Midtown",
    "Angela Herrington FNP",
    "Kybella Atlanta",
    "lip fillers Atlanta",
    "Jeuveau Atlanta",
    "aesthetic injector Atlanta",
    "Atlanta medical spa",
  ],
  authors: [{ name: "Angela Herrington, FNP-C" }],
  openGraph: {
    title: "Atlanta Medical Aesthetics | Angela Herrington, FNP-C",
    description:
      "Board-certified injector. Allergan Top 500. #1 Jeuveau provider in Georgia. Expert aesthetic treatments across Atlanta's Midtown and Beltline locations.",
    url: "https://atlantamedicalaesthetics.com",
    siteName: "Atlanta Medical Aesthetics",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Atlanta Medical Aesthetics | Angela Herrington, FNP-C",
    description:
      "Board-certified injector. Allergan Top 500. #1 Jeuveau in Georgia. Expert Botox, fillers, Kybella across Atlanta.",
  },
  alternates: {
    canonical: "https://atlantamedicalaesthetics.com",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${bodyFont.variable} antialiased`}
    >
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
