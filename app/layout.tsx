import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";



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
    <html>
      <body>
        <NavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
