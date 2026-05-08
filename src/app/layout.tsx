import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { LangAttribute } from "@/components/lang-attribute";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ExportLighting — LED Desk & Ambient Lighting Manufacturer",
    template: "%s · ExportLighting",
  },
  description:
    "Factory-direct LED desk lamps, RGB ambient systems, and OEM/ODM programs for global distributors.",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "ExportLighting",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontMono.variable} min-h-screen font-sans`}
      >
        <Providers>
          <LangAttribute />
          {children}
        </Providers>
      </body>
    </html>
  );
}
