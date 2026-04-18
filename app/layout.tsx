import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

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
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {`(() => {
            const storedTheme = window.localStorage.getItem("bosire-theme");
            document.documentElement.dataset.theme = storedTheme === "dark" ? "dark" : "light";
          })();`}
        </Script>
        {children}
      </body>
    </html>
  );
}
