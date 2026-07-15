import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "aedifactor | Aedifactor Launch™ — Done-For-You Business Websites",
  description:
    "Aedifactor Launch™ turns your business into a professional, launch-ready website in about 14 days. Explain it once — we handle the rest. Starting at ₹59,000.",
  keywords: [
    "website design India",
    "landing page India",
    "done-for-you business setup",
    "premium website design",
    "productized website service",
    "startup website India",
    "business launch website",
    "website studio India",
  ],
  openGraph: {
    title: "aedifactor — We don’t build websites. We launch businesses.",
    description:
      "Aedifactor Launch™: a professional, launch-ready website in about 14 days.",
    type: "website",
    locale: "en_IN",
    siteName: "aedifactor",
  },
  twitter: {
    card: "summary_large_image",
    title: "aedifactor — Aedifactor Launch™",
    description:
      "Your business, turned into a launch-ready website in about 14 days.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
