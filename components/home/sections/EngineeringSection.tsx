import Link from "next/link";
import { engineering } from "@/lib/homepage-data";
import { Action, SectionHeading } from "../HomeUI";

export default function EngineeringSection() {
  return (
    <section className="bg-slate-50 px-6 py-20 lg:px-8">
            <div className="mx-auto max-w-7xl">
              <SectionHeading eyebrow="Demonstrate capability" title="Capability Demonstrated Through Engineering" description="CRT applies technical capability through the design, development, improvement, and support of real-world systems. Our engineering work helps organizations solve problems, improve operations, and create long-term value through technology." />
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{engineering.map((name) => <Link href="/systems-engineering" key={name} className="rounded-lg border border-slate-200 bg-white p-6 font-semibold hover:border-purple-500">{name} <span aria-hidden="true" className="float-right text-purple-700">↗</span></Link>)}</div>
              <div className="mt-8 flex flex-col items-start gap-4 border-l-4 border-purple-700 pl-6">
                <h3 className="text-xl font-semibold">Engineering Through Practice</h3>
                <p className="max-w-3xl text-slate-700">CRT's engineering work informs its training, and its training reinforces its engineering capability.</p>
                <Link href="/about" className="font-semibold text-purple-800 hover:underline">Learn About CRT →</Link>
              </div>
              <div className="mt-12 border-t border-slate-200 pt-10">
                <h3 className="text-xl font-semibold">Recent Engineering Work</h3>
                <p className="mt-3 max-w-2xl text-slate-700">This section is reserved for selected, verified engineering work. Project details will be added after publication approval.</p>
                <div className="mt-7 grid gap-4 md:grid-cols-3">
                  {["CRT Systems", "Client Systems", "Student Systems"].map((category) => (
                    <div key={category} className="rounded-lg border border-dashed border-slate-300 bg-white p-6">
                      <p className="text-xs font-bold uppercase tracking-widest text-purple-800">{category}</p>
                      <p className="mt-4 text-lg font-semibold text-slate-900">Evidence being prepared</p>
                      <p className="mt-3 text-sm leading-relaxed text-slate-700">Verified problem, approach, implementation and outcome information will be published here.</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6"><Action href="/projects" secondary>View Projects</Action></div>
              </div>
            </div>
          </section>
  );
}
