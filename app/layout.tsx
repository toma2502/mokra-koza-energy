import type { Metadata } from "next";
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
  title: "Mokra Koza Energy | Probudi Zvijer u Sebi",
  description: "Premium energy drink s električnim ukusom koji te gura iznad limita. Bez šećera. Bez kompromisa. Samo čista energija.",
  keywords: ["energy drink", "mokra koza", "premium energy", "bez šećera", "kofein"],
  openGraph: {
    title: "Mokra Koza Energy | Probudi Zvijer u Sebi",
    description: "Premium energy drink s električnim ukusom koji te gura iznad limita.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="hr" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
