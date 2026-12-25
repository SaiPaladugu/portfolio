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
  title: "Sai Paladugu",
  description:
    "Machine Learning Engineer II at Shopify working on Campaign Autopilot: cross-channel ad bidding, budget recommendation, and low-latency Rust ML inference. Previously Valence Labs (Mila) and Recursion x NVIDIA.",
  openGraph: {
    title: "Sai Paladugu",
    description:
      "Machine Learning Engineer II at Shopify working on Campaign Autopilot: cross-channel ad bidding, budget recommendation, and low-latency Rust ML inference.",
    url: "/",
    siteName: "Sai Paladugu",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-neutral-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
