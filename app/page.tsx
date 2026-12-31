import {shareImage} from "@/lib/share-image";
import type { Metadata } from "next";
import Homepage from "@/components/home/Homepage";

export const metadata: Metadata = {
  title: "Coast Research Technology | Systems Built. Capability Developed.",
  description:
    "Based in Ibadan, Nigeria, Coast Research Technology develops technical capability through systems engineering, implementation, practical training, and real-world projects.",
  alternates: { canonical: "https://coastresearchtechnology.com/" },
  openGraph: { images: [shareImage("/media/social/home.png")], 
    title: "Systems Built. Capability Developed. | Coast Research Technology",
    description:
      "Engineering, implementation, and practice that develop capability and build meaningful systems.",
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
      description: "Systems engineering and practical technical capability development in Ibadan, Nigeria.",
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
