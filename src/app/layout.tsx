import type { Metadata } from "next";
import { Inter, Newsreader } from "next/font/google";
import "./globals.css";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${PORTFOLIO_CONFIG.name} | ${PORTFOLIO_CONFIG.title}`,
  description: PORTFOLIO_CONFIG.heroIntro,
  keywords: [
    "Sumiya Aktar",
    "Bookkeeping",
    "Accounting Support",
    "QuickBooks Online",
    "AppFolio",
    "Bank Reconciliation",
    "Financial Reporting",
    "Microsoft Excel",
  ],
  openGraph: {
    title: `${PORTFOLIO_CONFIG.name} — ${PORTFOLIO_CONFIG.title}`,
    description: PORTFOLIO_CONFIG.heroIntro,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable}`}>
      <body className="font-sans bg-surface-primary text-ink-primary antialiased">
        {children}
      </body>
    </html>
  );
}
