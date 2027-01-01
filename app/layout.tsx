import type { Metadata, Viewport } from "next";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const headingFont = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-heading",
  display: "swap",
});

const bodyFont = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Opa Bar + Mezze | Brisbane's Best Greek Restaurant",
  description:
    "Join us for Brisbane's best Greek cuisine. Overlooking the Brisbane River and Story Bridge, Opa Bar + Mezze offers stunning fare in a beautiful riverside setting. Situated just off Eagle Street with parking specials available.",
  keywords: [
    "Opa Bar Brisbane",
    "Greek Restaurant Brisbane",
    "Riverside Dining Brisbane",
    "Eagle Street Restaurant",
    "Mezze Bar Brisbane",
  ],
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Opa Bar + Mezze | Brisbane's Best Greek Restaurant",
    description:
      "Authentic Greek cuisine overlooking the Brisbane River and Story Bridge.",
    url: "https://www.opabar.com.au",
    siteName: "Opa Bar + Mezze",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${headingFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning /* browser extensions add attributes here before React loads */
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
