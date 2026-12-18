import type { Metadata } from "next";
import { Geist, Geist_Mono, Nunito_Sans, Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import Footer from "@/components/Layout/Footer";
import Headers from "@/components/Layout/Headers";
import { NextIntlClientProvider } from "next-intl";
import BackToTop from "@/components/UI/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const heading = Cormorant_Garamond({ variable: "--font-heading", subsets: ["latin", "latin-ext"], weight: ["500", "600"] });
const accent  = Montserrat({ variable: "--font-accent", subsets: ["latin", "latin-ext"], weight: ["500", "600"] });
const body    = Nunito_Sans({ variable: "--font-body", subsets: ["latin", "latin-ext"], weight: ["400", "600"] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${heading.variable} ${accent.variable} ${body.variable} antialiased`}
      >
        <NextIntlClientProvider>
          <Headers />
          {children}
          <BackToTop />
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
