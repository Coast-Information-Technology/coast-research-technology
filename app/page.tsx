import {socialPreview} from "@/lib/share-image";
import type { Metadata } from "next";
import Homepage from "@/components/home/Homepage";

export const metadata: Metadata = {
  title: "Coast Research Technology | Systems Built. Capability Developed.",
  description:
    "CRT builds and supports technology systems for organisations across Nigeria and the United Kingdom and trains technology professionals in Ibadan.",
  alternates: { canonical: "https://coastresearchtechnology.com/" },
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/")]},
    openGraph: { images: [socialPreview("/")], 
    title: "Systems Built. Capability Developed. | Coast Research Technology",
    description:
      "CRT builds and supports technology systems for organisations across Nigeria and the United Kingdom and trains technology professionals in Ibadan.",
    url: "https://coastresearchtechnology.com/",
    siteName: "Coast Research Technology",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://coastresearchtechnology.com/#organization",
      name: "Coast Research Technology",
      url: "https://coastresearchtechnology.com/",
      logo: "https://coastresearchtechnology.com/logoCoast.png",
      description: "CRT builds and supports technology systems for organisations across Nigeria and the United Kingdom and trains technology professionals in Ibadan.",
      areaServed: ["Nigeria", "United Kingdom"],
      location: { "@type": "Place", address: { "@type": "PostalAddress", streetAddress: "No. 36 Akintola Way, Ibadan Polytechnic Road, Arometa", postalCode: "200285", addressLocality: "Ibadan", addressRegion: "Oyo", addressCountry: "NG" } }
    },
    {
      "@type": "WebSite",
      "@id": "https://coastresearchtechnology.com/#website",
      name: "Coast Research Technology",
      url: "https://coastresearchtechnology.com/",
      publisher: { "@id": "https://coastresearchtechnology.com/#organization" }
    }
  ]
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <Homepage />
    </>
  );
}
