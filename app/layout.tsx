import type { Metadata } from "next";
import Script from "next/script";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap"
});

const siteUrl = "https://bosire.me";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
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
  ],
  authors: [{ name: "Bryan Bosire" }],
  alternates: {
    canonical: siteUrl
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Bryan Bosire",
    title: "Bryan Bosire | Machine Learning Engineer",
    description:
      "Building AI systems that move from research into real decisions — credit risk, forecasting, NLP, and production ML.",
    images: [
      {
        url: "/images/KEV_3484-hero.webp",
        width: 1200,
        height: 1200,
        alt: "Portrait of Bryan Bosire"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Bryan Bosire | Machine Learning Engineer",
    description:
      "Building AI systems that move from research into real decisions — credit risk, forecasting, NLP, and production ML.",
    images: ["/images/KEV_3484-hero.webp"]
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
            try {
              const stored = window.localStorage.getItem("bosire-theme");
              const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
              const theme = stored === "dark" || stored === "light"
                ? stored
                : (prefersDark ? "dark" : "light");
              document.documentElement.dataset.theme = theme;

              // Only arm scroll-reveal when motion is allowed, so reduced-motion
              // and no-JS visitors always see fully-rendered content.
              if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                document.documentElement.classList.add("reveal-ready");
              }
            } catch (error) {
              document.documentElement.dataset.theme = "light";
            }
          })();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
