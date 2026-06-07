import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cygnus.tech"),
  title: "CYGNUS — Cybernetic Evolution Platform",
  description: "A futuristic competition-grade platform merging human creativity with machine intelligence.",
  keywords: ["CYGNUS", "AI", "Cybernetics", "Evolution", "WebGL", "Three.js", "GSAP"],
  authors: [{ name: "Antigravity Architect" }],
  openGraph: {
    title: "CYGNUS — Cybernetic Evolution Platform",
    description: "A futuristic competition-grade platform merging human creativity with machine intelligence.",
    url: "https://cygnus.tech",
    siteName: "CYGNUS",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "CYGNUS System Interface Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CYGNUS — Cybernetic Evolution Platform",
    description: "A futuristic competition-grade platform merging human creativity with machine intelligence.",
    images: ["/og-image.png"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${orbitron.variable} ${inter.variable} dark antialiased`}>
      <body className="min-h-screen bg-[#050505] text-white font-inter selection:bg-[#00E5FF] selection:text-[#050505]">
        <SmoothScroll>
          <div className="relative flex min-h-screen flex-col overflow-x-hidden">
            {/* Cybernetic grid overlay */}
            <div className="pointer-events-none fixed inset-0 z-0 cyber-grid opacity-30" />
            <Navbar />
            <main className="relative z-10 flex-grow flex flex-col">{children}</main>
            <Footer />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
