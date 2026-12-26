import type { Metadata } from "next";
import Homepage from "@/components/home/Homepage";

export const metadata: Metadata = {
  title: "Coast Research Technology | Systems Built. Capability Developed.",
  description:
    "Coast Research Technology develops technical capability through engineering, implementation, and practice. Explore training, systems engineering, projects, talent, and verification.",
  alternates: { canonical: "https://coastresearchtechnology.com/" },
  openGraph: {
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
      description: "Systems engineering and practical technical capability development."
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
