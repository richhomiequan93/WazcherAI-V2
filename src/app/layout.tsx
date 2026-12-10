import type { Metadata } from "next";
import { Funnel_Display, Inter, Fragment_Mono } from "next/font/google";
import "./globals.css";

const funnel = Funnel_Display({ subsets: ["latin"], variable: "--font-funnel", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const fmono = Fragment_Mono({ subsets: ["latin"], weight: "400", variable: "--font-fmono", display: "swap" });

export const metadata: Metadata = {
  title: "Wazcher | Get Your Brand Cited by ChatGPT, Claude & Gemini",
  description:
    "Most brands rank on Google but are invisible to AI. Wazcher helps you get cited by ChatGPT, Claude, Gemini and Perplexity — where your customers are actually asking.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${funnel.variable} ${inter.variable} ${fmono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Wazcher",
              url: "https://wazcher.com",
            }),
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
