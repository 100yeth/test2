import type { Metadata } from "next";
import { Sora, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ChainPulse — Professional Research For Crypto Natives & Institutions",
  description:
    "ChainPulse delivers institutional-grade crypto research, weekly issues, and in-depth reports for crypto natives and professional investors.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} ${plusJakartaSans.variable}`}>
      <body className="bg-[#0a0a0a] text-white font-jakarta antialiased">
        {children}
      </body>
    </html>
  );
}
