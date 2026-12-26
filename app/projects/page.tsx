import type { Metadata } from "next";
import UpcomingPage from "@/components/public/UpcomingPage";
export const metadata: Metadata = {
  title: "Projects and Evidence | Coast Research Technology",
  description: "CRT's selected systems, client work, student engineering projects, and research evidence will be published here after validation and permission to disclose.",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <UpcomingPage eyebrow="Demonstrate Capability" title="Projects and Evidence" explanation="CRT's selected systems, client work, student engineering projects, and research evidence will be published here after validation and permission to disclose." />;
}
