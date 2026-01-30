import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/src/components/headerFooter/Header";
import Footer from "@/src/components/headerFooter/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Crew-Pather",
  description: "CrewPather is a workforce management platform built specifically for traffic control and flagging companies in the United States.",

  openGraph: {
    title: "CrewPather",
    description:
      "CrewPather is a workforce management platform built specifically for traffic control and flagging companies in the United States.",
    url: "https://dev.crewpather.sudors.in/",
    siteName: "CrewPather",
    images: [
      {
        url: "https://dev.crewpather.sudors.in/OGP_.png",
        width: 1200,
        height: 630,
        alt: "CrewPather – Workforce Management Platform",
      },
    ],
    type: "website",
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
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
