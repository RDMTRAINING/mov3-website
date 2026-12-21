import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName, url: siteConfig.siteUrl }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "MOV3",
    "MOV3 PROJECT S.R.L.",
    "Applied Sports Science",
    "Biomechanics",
    "GPS IMU Analytics",
    "Force Plates",
    "Return to Play",
    "Fisioterapia Sportiva",
    "Preparazione Atletica",
  ],
  icons: {
    icon: [{ url: "/images/logo-circle.svg", type: "image/svg+xml" }],
    shortcut: ["/images/logo-circle.svg"],
    apple: [{ url: "/images/logo-circle.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    locale: "it_IT",
    url: siteConfig.siteUrl,
    siteName: `${siteConfig.name} — ${siteConfig.legalName}`,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — ${siteConfig.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="it"
      className={`${plusJakartaSans.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased selection:bg-[#185CFF]/15 selection:text-[#185CFF]">
        {children}
      </body>
    </html>
  );
}
