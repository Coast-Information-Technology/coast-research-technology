import type { Metadata } from "next";
import UpcomingPage from "@/components/public/UpcomingPage";
export const metadata: Metadata = {
  title: "CRT Talent | Coast Research Technology",
  description: "CRT Talent is intended to present approved, opt-in talent profiles supported by practical capability and verifiable work.",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <UpcomingPage eyebrow="Extend Capability" title="CRT Talent" explanation="CRT Talent is intended to present approved, opt-in talent profiles supported by practical capability and verifiable work." />;
}
