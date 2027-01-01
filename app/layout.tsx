import {socialPreview} from "@/lib/share-image";
import OfflineSupport from "./OfflineSupport";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer/footer";
import { Navbar } from "@/components/Navbar/navbar";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://coastresearchtechnology.com"),
  applicationName: "Coast Research Technology",
  manifest: "/manifest.webmanifest",
  icons: { apple: "/crt-180.png" },
  appleWebApp: { capable: true, title: "CRT" },
  title: {
    default: "Coast Research Technology | Systems Built. Capability Developed.",
    template: "%s",
  },
  description: "Systems engineering, implementation, and practical technical capability development at Coast Research Technology.",
  openGraph: {
    images: [socialPreview("/")],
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{__html:`(function(){
          // Preserve Netlify's attribution. Its leading line break is an extra text
          // node in the head and breaks React 18 document hydration.
          for (const node of document.head.childNodes) {
            const previous = node.previousSibling;
            if (node.nodeType === 8 && node.data.includes("This site is hosted on Netlify") &&
                previous && previous.nodeType === 3 && !previous.data.trim()) {
              previous.remove();
              break;
            }
          }
          var mode;
          try {mode=localStorage.getItem("crt-theme")} catch(e){}
          if(mode==="dark" || (!mode && window.matchMedia("(prefers-color-scheme: dark)").matches)){
            document.documentElement.classList.add("dark");
          }
        })();`}}/>
      </head>
      <body className={inter.className}>
        <Navbar />
        {children}
        <Footer />
        <OfflineSupport />
      </body>
    </html>
  );
}
