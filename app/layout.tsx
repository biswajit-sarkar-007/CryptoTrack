import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientThemeLayout from "@/components/ClientThemeLayout";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CryptoTrack - Real-Time Cryptocurrency Charts & Analytics",
  description:
    "Track cryptocurrency prices in real-time with advanced charts, live market data, and powerful analytics tools. Monitor Bitcoin, Ethereum, and thousands of other cryptocurrencies.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClientThemeLayout>{children}</ClientThemeLayout>
      </body>
    </html>
  );
}
