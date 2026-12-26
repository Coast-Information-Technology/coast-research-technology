import Link from "next/link";
import { SectionHeading } from "../HomeUI";

export default function TalentSection() {
  return (
    <section className="bg-purple-950 px-6 py-20 text-white lg:px-8">
            <div className="mx-auto max-w-7xl">
              <SectionHeading eyebrow="Extend capability" title="Capability Extended Into The World" inverse description="Capability creates the greatest value when it is applied beyond the classroom, project environment, or training experience. CRT Talent represents approved and curated individuals who have demonstrated growth through implementation, projects, reviews, and practical technical development." />
              <ul className="flex flex-wrap gap-3">{["Opt-In", "Approved", "Curated", "Evidence-Based"].map((s) => <li key={s} className="rounded-full border border-purple-300 px-5 py-2 text-purple-100">{s}</li>)}</ul>
              <div className="mt-9"><Link href="/talent" className="inline-flex min-h-12 items-center rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100">Explore Talent →</Link></div>
            </div>
          </section>
  );
}
