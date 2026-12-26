import type { Metadata } from "next";
import { notFound } from "next/navigation";
import UpcomingPage from "@/components/public/UpcomingPage";

const programs: Record<string, string> = {
  "software-development": "Software Development",
  "cyber-security": "Cyber Security",
  "data-science-ai": "Data Science & AI",
  "data-analytics": "Data Analytics",
  "database-administration": "Database Administration",
  "mobile-development": "Mobile Application Development",
};

export function generateStaticParams() {
  return Object.keys(programs).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const title = programs[params.slug];
  if (!title) return { title: "Program Not Found | CRT", robots: { index: false } };
  return { title: `${title} Training | Coast Research Technology`, robots: { index: false, follow: true } };
}

export default function ProgramPage({ params }: { params: { slug: string } }) {
  const title = programs[params.slug];
  if (!title) notFound();
  return <UpcomingPage eyebrow="Develop Technical Capability" title={title} explanation={`CRT is preparing the detailed ${title} curriculum, programme structure, admissions information, and implementation-led learning pathway for publication.`} nextHref="/training" nextLabel="Explore All Training" />;
}
