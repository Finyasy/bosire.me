import type { Metadata } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  title: "Bryan Bosire | Machine Learning Engineer",
  description:
    "A modern one-page portfolio for Bryan Bosire, showcasing machine learning, MLOps, NLP, and production-grade data work.",
  keywords: [
    "Bryan Bosire",
    "Machine Learning Engineer",
    "Data Scientist",
    "MLOps",
    "NLP",
    "Portfolio"
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${spaceGrotesk.variable}`}>{children}</body>
    </html>
  );
}
