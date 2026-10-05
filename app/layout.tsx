import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CommandMenu from "@/components/layout/CommandMenu";
import CanvasWrapper from "@/components/canvas/CanvasWrapper";
import Preloader from "@/components/layout/Preloader";
import { LenisWrapper } from "@/components/layout/ClientProviders";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashmita Goyal | AI/ML Engineer & Systems Builder",
  description:
    "Portfolio of Ashmita Goyal — B.Tech Data Science (CGPA 9.31), AI/ML at C-DOT and NSUT CoE in AI. Speech pipelines, local LLM execution, and intelligent applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LenisWrapper>
          <Preloader />
          {/* Neural Topology Background - dynamically loaded via client wrapper */}
          <CanvasWrapper className="fixed inset-0 z-[-1]" />
          <Header />
          <main className="flex-1 pb-20">{children}</main>
          <Footer />
          <CommandMenu />
        </LenisWrapper>
      </body>
    </html>
  );
}