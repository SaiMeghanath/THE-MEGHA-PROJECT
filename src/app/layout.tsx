import type { Metadata } from "next";
import { Fraunces, Inter, DM_Mono } from "next/font/google";
import "./globals.css";
import Cursor from "../components/Cursor";
import { Analytics } from "@vercel/analytics/next";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["200", "300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "THE MEGHA PROJECT",
  description: "An interactive digital identity and living archive documenting the journey of Aladurthi Sai Meghanath, a student from Tirupati becoming an AI researcher researching low-resource languages, explainable AI, and computational humanities.",
  keywords: ["Megha", "Aladurthi Sai Meghanath", "AI Researcher", "Explainable AI", "NLP", "Telugu NLP", "Computational Humanities", "Tokyo MEXT PhD"],
  authors: [{ name: "Aladurthi Sai Meghanath", url: "https://github.com/SaiMeghanath" }],
  openGraph: {
    title: "THE MEGHA PROJECT",
    description: "An interactive digital identity and living archive documenting the journey of Aladurthi Sai Meghanath, a student from Tirupati becoming an AI researcher.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable} ${dmMono.variable}`}>
      <body className="font-sans bg-bg text-text antialiased selection:bg-accent-dim selection:text-accent no-scrollbar overflow-x-hidden">
        <Cursor />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
