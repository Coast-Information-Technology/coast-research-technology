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

export default function Page() {
  return <Homepage />;
}
