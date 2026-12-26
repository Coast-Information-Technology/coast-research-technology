import Link from "next/link";
import { capabilities } from "@/lib/homepage-data";
import { SectionHeading } from "../HomeUI";
export default function ValueSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" aria-labelledby="value-heading">
            <SectionHeading id="value-heading" eyebrow="Our capability model" title="How CRT Creates Value" description="CRT develops capability, demonstrates capability through real-world implementation, and extends that capability into organizations, communities, and industries." />
            <div className="grid gap-5 md:grid-cols-3">
              {capabilities.map((item) => (
                <article key={item.title} className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-7">
                  <p className="text-sm font-bold text-purple-700">{item.number}</p>
                  <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 flex-1 leading-relaxed text-slate-700">{item.description}</p>
                  <Link href={item.href} className="mt-8 font-semibold text-purple-800 underline-offset-4 hover:underline">{item.label} <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </section>
  );
}