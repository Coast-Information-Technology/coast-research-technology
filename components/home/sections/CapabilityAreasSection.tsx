import Link from "next/link";
import { disciplines, engineering } from "@/lib/homepage-data";
import { SectionHeading } from "../HomeUI";

export default function CapabilityAreasSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
            <SectionHeading eyebrow="Develop capability" title="Areas of Capability Development" description="CRT develops capability across multiple technical disciplines through implementation, projects, engineering practice, and structured learning." />
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {disciplines.map(([name, href]) => (
                <Link key={name} href={href} className="flex min-h-28 items-center justify-between rounded-lg border border-slate-200 p-6 font-semibold transition-colors hover:border-purple-500 hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600"><span>{name}</span><span className="text-purple-700" aria-hidden="true">↗</span></Link>
              ))}
            </div>
            <div className="mt-8 rounded-xl bg-slate-950 p-8 text-white md:flex md:items-center md:justify-between md:gap-8">
              <div><h3 className="text-xl font-semibold">Capability Through Practice</h3><p className="mt-3 max-w-2xl text-slate-200">CRT programs emphasize implementation, projects, correction, repetition, review, and system delivery. Capability is built through practice.</p></div>
              <div className="mt-6 shrink-0 md:mt-0"><Link className="font-semibold text-purple-200 underline-offset-4 hover:underline" href="/training">Explore Training →</Link></div>
            </div>
          </section>
  );
}
