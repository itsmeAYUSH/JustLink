import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "JustLink • Save every link. Find it in seconds.",
  description:
    "A visual bookmark manager with rich previews, web-style search, PIN-locked folders and a Chrome and Edge extension.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={montserrat.variable}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
