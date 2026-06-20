import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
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
  title: "VideoVault — Your Video Archive",
  description:
    "Upload, store, and share your edited videos. A premium video hosting platform for creators.",
  keywords: ["video", "archive", "upload", "hosting", "creator", "portfolio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Ambient background glows */}
        <div className="bg-glow" />
        <div className="bg-glow-2" />

        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/[0.04] py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white/20 text-sm">
            VideoVault — Built for creators who care about their work.
          </div>
        </footer>
      </body>
    </html>
  );
}
