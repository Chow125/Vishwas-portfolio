import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AnimatedBackground from "@/components/layout/AnimatedBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Social Media Manager Portfolio",
  description: "A high-impact personal brand website showcasing YouTube channel growth and digital marketing expertise.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-dark-100 text-white min-h-screen selection:bg-youtube-mid selection:text-white`}
      >
        <AnimatedBackground />
        <Navbar />
        <main className="min-h-screen flex flex-col pt-24 pb-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
