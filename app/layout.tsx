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
  title:
    "aedifactor | Premium Websites & Done-For-You Business Setup",
  description:
    "aedifactor turns your idea, service, or product into a premium website and launch-ready business presence in one focused week. Research-backed copy, thoughtful design, done-for-you setup.",
  keywords: [
    "website design India",
    "landing page India",
    "done-for-you business setup",
    "premium website design",
    "business setup studio",
    "startup website India",
    "personal brand website",
    "website studio India",
  ],
  openGraph: {
    title:
      "aedifactor — You do the work that actually matters. We’ll handle the boring bit.",
    description:
      "Premium websites and done-for-you business setup, live in one focused week.",
    type: "website",
    locale: "en_IN",
    siteName: "aedifactor",
  },
  twitter: {
    card: "summary_large_image",
    title: "aedifactor — Premium websites & done-for-you business setup",
    description:
      "Your idea, turned into a polished online presence in one focused week.",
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
