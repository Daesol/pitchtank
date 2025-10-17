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
  title: "PitchTank - Where Ideas Meet Investors",
  description: "Experience the thrill of investing with $1,000,000 in simulated capital. Join our Monopoly pitching competition at The Vault in Ottawa.",
  keywords: ["pitch", "investor", "startup", "ottawa", "competition", "venture capital"],
  authors: [{ name: "Daesol Jung" }],
  openGraph: {
    title: "PitchTank - Where Ideas Meet Investors",
    description: "Experience the thrill of investing with $1,000,000 in simulated capital. Join our Monopoly pitching competition at The Vault in Ottawa.",
    type: "website",
    url: "https://luma.com/03bizmpf",
  },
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
        suppressHydrationWarning={true}
      >
        {children}
      </body>
    </html>
  );
}
