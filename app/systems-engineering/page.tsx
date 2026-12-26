import type { Metadata } from "next";
import UpcomingPage from "@/components/public/UpcomingPage";
export const metadata: Metadata = {
  title: "Systems Engineering | Coast Research Technology",
  description: "CRT applies systems thinking, implementation discipline, software engineering, automation, APIs, and infrastructure knowledge to solve organizational problems.",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <UpcomingPage eyebrow="Engineering Capability" title="Systems Engineering" explanation="CRT applies systems thinking, implementation discipline, software engineering, automation, APIs, and infrastructure knowledge to solve organizational problems." />;
}
