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
  title: "Fern & Frond • Boutique Plant Nursery",
  description:
    "Fern & Frond is a Portland plant nursery offering curated indoor plants, styling services, workshops, and concierge care.",
  openGraph: {
    title: "Fern & Frond • Boutique Plant Nursery",
    description:
      "Curated indoor plants, styling services, and workshops tailored to your light and lifestyle.",
    url: "https://agentic-bc0fb6cc.vercel.app",
    siteName: "Fern & Frond Plant Nursery",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fern & Frond • Boutique Plant Nursery",
    description:
      "A restorative plant shop for curated greenery, styling consultations, and hands-on workshops.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
