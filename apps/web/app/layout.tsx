import type { Metadata, Viewport } from "next";
import { Montserrat, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers";
import { APP_NAME } from "@/lib/brand";
import { readTheme, THEME_COOKIE } from "@/lib/preferences";
import "./globals.css";

const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: `${APP_NAME} · Save every link, find it in seconds`, template: `%s · ${APP_NAME}` },
  description:
    "JustLink is your personal link library: rich previews, tags, folders, full-text search and PIN-locked folders.",
  applicationName: APP_NAME,
  // The app is private: only the sign-in page opts back in to being found.
  robots: { index: false, follow: false },
  openGraph: { type: "website", siteName: APP_NAME, title: APP_NAME },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f7fc" },
    { media: "(prefers-color-scheme: dark)", color: "#0e0e1a" },
  ],
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  // The chosen theme is on <html> from the first byte, so the page never flashes the wrong colours.
  const theme = readTheme((await cookies()).get(THEME_COOKIE)?.value);
  return (
    <html lang="en" data-theme={theme ?? undefined} className={`${montserrat.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
