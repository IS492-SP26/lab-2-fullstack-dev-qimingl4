import React from "react"
import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";

import "./globals.css";

const _inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const _sora = Sora({ subsets: ["latin"], variable: "--font-sora" });

export const metadata: Metadata = {
  title: "Sarah Johnson | Web Developer & Designer",
  description:
    "I create beautiful, functional websites that help businesses grow. View my portfolio and get in touch.",
};

export const viewport: Viewport = {
  themeColor: "#0ea5e9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${_inter.variable} ${_sora.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
