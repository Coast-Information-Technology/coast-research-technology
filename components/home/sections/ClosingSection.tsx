import Link from "next/link";
import { engineering } from "@/lib/homepage-data";

export default function ClosingSection() {
  return (
    <section className="bg-slate-950 px-6 py-20 text-white lg:px-8">
            <div className="mx-auto max-w-7xl">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-purple-300">The next step</p>
              <h2 className="mt-4 max-w-4xl text-3xl font-semibold md:text-5xl">Build Capability. Build Systems. Create Value.</h2>
              <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-200">Whether you are looking to develop technical capability, build a system, verify credentials, discover talent, or explore opportunities for collaboration, CRT provides a structured environment for growth, implementation, and long-term value creation.</p>
              <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {([["Develop Capability", "/training"], ["Build Systems", "/systems-engineering"], ["Explore Talent", "/talent"], ["Verify Credentials", "/verify"]] as const).map(([name, href]) => <Link key={name} href={href} className="rounded-md border border-slate-600 p-5 font-semibold hover:border-purple-300 hover:bg-white/10">{name} <span aria-hidden="true">→</span></Link>)}
              </div>
              <div className="mt-10"><Link href="/contact" className="inline-flex min-h-12 items-center rounded-md bg-white px-6 py-3 font-semibold text-slate-950 hover:bg-purple-100">Contact CRT →</Link></div>
            </div>
          </section>
  );
}
