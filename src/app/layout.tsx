import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saipaladugu.com"),
  title: "Sai Paladugu — Machine Learning Engineer",
  description:
    "Machine Learning Engineer II at Shopify building Campaign Autopilot — cross-channel budget allocation, real-time ad auctions, and online bandits. Previously Valence Labs (Mila) and Recursion × NVIDIA.",
  openGraph: {
    title: "Sai Paladugu — Machine Learning Engineer",
    description:
      "Machine Learning Engineer II at Shopify building Campaign Autopilot — cross-channel budget allocation, real-time ad auctions, and online bandits. Previously Valence Labs (Mila) and Recursion × NVIDIA.",
    url: "/",
    siteName: "Sai Paladugu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#050507",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
