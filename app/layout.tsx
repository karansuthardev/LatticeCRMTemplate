import type { Metadata, Viewport } from "next";
import "./globals.css";

import { GeistSans } from "geist/font/sans";
import { GeistSerif } from "geist/font/serif";
import Navbar from "./components/navbar";
import Footer from "./footer";

export const metadata: Metadata = {
  title: "Lattice",
  description: "NextGen CRM",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f4f5" },
    { media: "(prefers-color-scheme: dark)", color: "#18181b" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistSerif.variable} h-full antialiased font-sans`}
    >
      <body className="relative flex min-h-full flex-col bg-zinc-100 antialiased scrollbar-none selection:bg-orange-100 selection:text-orange-950">
        <Navbar />
        <div className="flex flex-1 flex-col w-full">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
