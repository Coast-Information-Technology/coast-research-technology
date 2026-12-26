import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer/footer";
import { Navbar } from "@/components/Navbar/navbar";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://coastresearchtechnology.com"),
  applicationName: "Coast Research Technology",
  title: {
    default: "Coast Research Technology | Systems Built. Capability Developed.",
    template: "%s",
  },
  description: "Systems engineering, implementation, and practical technical capability development at Coast Research Technology.",
  openGraph: {
    siteName: "Coast Research Technology",
    locale: "en_NG",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
