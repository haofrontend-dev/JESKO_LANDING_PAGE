import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import LenisProvider from "../../components/LenisProvider";
import Header from "../../components/Header";
import FloatingButton from "../../components/FloatingButton";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Jesko Jets | Redefining Luxury",
  description: "Experience the ultimate cinematic web experience with Jesko Jets.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased font-sans bg-[#050505] text-white">
        <LenisProvider>
          <Header />
          {children}
          <FloatingButton />
        </LenisProvider>
      </body>
    </html>
  );
}
