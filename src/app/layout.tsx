import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DeployVersionGuard } from "./components/DeployVersionGuard";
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
  title: "Foxhole materials calculator",
  description: "Calculates materials and vehicles",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased app-body`}
      >
        <DeployVersionGuard />
        {children}
      </body>
    </html>
  );
}
