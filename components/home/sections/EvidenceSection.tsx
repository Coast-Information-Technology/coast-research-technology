import Link from "next/link";
import { engineering, evidence } from "@/lib/homepage-data";
import { Action, SectionHeading } from "../HomeUI";

export default function EvidenceSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading eyebrow="Evidence" title="Capability Demonstrated Through Evidence" description="Capability is best demonstrated through evidence. CRT showcases selected systems, implementations, engineering work, and capability artifacts that reflect technical thinking, problem solving, and real-world execution." />
            <div className="grid gap-4 md:grid-cols-4">
              {evidence.map((item) => (
                <Link key={item.title} href={item.href} className="rounded-lg border border-slate-200 p-6 hover:border-purple-500 hover:bg-purple-50">
                  <h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-3 text-slate-700">{item.description}</p><span className="mt-6 inline-block font-semibold text-purple-800">Explore →</span>
                </Link>
              ))}
            </div>
            <div className="mt-8"><Action href="/projects" secondary>View Projects</Action></div>
          </section>
  );
}
