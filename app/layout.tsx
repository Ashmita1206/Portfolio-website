import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CommandMenu from "@/components/layout/CommandMenu";
import CanvasWrapper from "@/components/canvas/CanvasWrapper";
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
  title: "Ashmita Goyal | Portfolio",
  description: "Portfolio of Ashmita Goyal - Software Engineer & Researcher",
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