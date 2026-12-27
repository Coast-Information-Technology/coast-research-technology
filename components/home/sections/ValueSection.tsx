import Link from "next/link";
import { capabilities } from "@/lib/homepage-data";
import { SectionHeading } from "../HomeUI";
export default function ValueSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" aria-labelledby="value-heading">
            <SectionHeading id="value-heading" eyebrow="How CRT Creates Value" title="Building Systems. Developing People. Creating Opportunities." description="At Coast Research Technology, we create value in two important ways: by engineering technology solutions that solve real problems, and by developing people with the knowledge and practical skills to build, manage, and improve technology. Together, these activities support our wider goal of helping technical knowledge create meaningful results for people, businesses, and society." />
            <div className="grid gap-5 md:grid-cols-3">
              {capabilities.map((item) => (
                <article key={item.title} className="flex flex-col rounded-xl border border-slate-200 bg-slate-50 p-7">
                  <p className="text-sm font-bold text-purple-700">{item.number}</p>
                  <h3 className="mt-6 text-2xl font-semibold">{item.title}</h3>
                  <p className="mt-4 flex-1 whitespace-pre-line leading-relaxed text-slate-700">{item.description}</p>
                  <Link href={item.href} className="mt-8 font-semibold text-purple-800 underline-offset-4 hover:underline">{item.label} <span aria-hidden="true">→</span></Link>
                </article>
              ))}
            </div>
          </section>
  );
}