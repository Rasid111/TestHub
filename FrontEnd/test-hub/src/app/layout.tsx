import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "./components/Navigation";
import Link from "next/link";
import Search from "./components/Search";
import Image from "next/image";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TestHub",
  description: "Made by Rasid",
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
        <header>
          <div className="flex items-center justify-between p-4 bg-gray-100">
            <div className="h-10 w-25">
              <img
                src="/logo.png"
                alt="Logo"
                className="h-full w-full object-cover"
              />
            </div>
            <Navigation />
            <Link
              href="/profile"
              className="flex justify-between items-center gap-3 text-lg"
            >
              <Image
                src="/default_pfp.svg"
                alt="pfp"
                className="rounded-full aspect-square"
                width={40}
                height={40}
              />
              Profile
            </Link>
          </div>
          <Search />
        </header>
        {children}
      </body>
    </html>
  );
}
