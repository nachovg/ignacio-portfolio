import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import MouseGlow from "@/components/ui/MouseGlow";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});


export const metadata: Metadata = {
  title: "Ignacio Villalobos | Front-End Engineer",
  description: "Front-End Engineer focused on React, TypeScript, React Native and scalable digital products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html  className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-slate-50">
        <MouseGlow />
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
