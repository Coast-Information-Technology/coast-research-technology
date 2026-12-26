import type { Metadata } from "next";
import UpcomingPage from "@/components/public/UpcomingPage";
export const metadata: Metadata = {
  title: "Certificate Verification | Coast Research Technology",
  description: "CRT's secure verification service will confirm the authenticity of eligible credentials. Verification is not yet available in this staging preview.",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <UpcomingPage eyebrow="Trust and Authenticity" title="Certificate Verification" explanation="CRT's secure verification service will confirm the authenticity of eligible credentials. Verification is not yet available in this staging preview." />;
}
