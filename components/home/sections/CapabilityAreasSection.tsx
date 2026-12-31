import TrainingFilm from "@/app/training/TrainingFilm";
import Link from "next/link";
import { SectionHeading } from "../HomeUI";

const capabilities = [
  { slug: "software-development", name: "Software Development", description: "Learn to plan, build, test, and improve software applications and systems that solve practical problems." },
  { slug: "cyber-security", name: "Cybersecurity", description: "Understand threats, prevent unauthorized access, identify vulnerabilities, and help protect systems, networks, and information." },
  { slug: "data-science-ai", name: "Data Science & AI", description: "Use data, statistics, and intelligent technologies to discover patterns, make predictions, and develop useful solutions." },
  { slug: "data-analytics", name: "Data Analytics", description: "Collect, organize, and analyze data to understand what is happening and support better decisions." },
  { slug: "database-administration", name: "Database Administration", description: "Learn to manage, secure, monitor, optimize, and recover databases that important applications depend on." },
  { slug: "mobile-development", name: "Mobile Application Development", description: "Design, develop, test, and maintain mobile applications that help people access services and solve everyday problems." },
];

export default function CapabilityAreasSection() {
  return (
    <section aria-labelledby="capability-heading" className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <div className="mb-9 grid items-center gap-6 lg:grid-cols-2 lg:gap-14">
        <div id="capability-heading"><SectionHeading eyebrow="Practical training in Ibadan" title="What would you like to build?" description="You might want to build a mobile app, turn business records into useful reports or protect a company’s systems. Explore the skills each profession requires and how you’ll practise them at CRT." /></div>
        <TrainingFilm scene="hero" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {capabilities.map((item) => (
          <article key={item.name} className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-purple-400 hover:bg-purple-50/40">
            <h3 className="text-lg font-semibold text-slate-950">{item.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-slate-700">{item.description}</p>
            <Link href={"/training/"+item.slug} aria-label={"Explore "+item.name} className="mt-5 inline-block text-sm font-semibold text-purple-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-600">Explore programme <span aria-hidden="true">→</span></Link>
          </article>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-5 rounded-xl bg-slate-950 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
        <div><h3 className="text-xl font-semibold">Learn. Build. Test. Improve.</h3><p className="mt-2 max-w-2xl leading-7 text-slate-200">Capability grows through implementation, review, correction, and repeated practice—not a certificate alone.</p></div>
        <Link href="/training" className="shrink-0 font-semibold text-purple-200 underline-offset-4 hover:underline">Explore CRT Training <span aria-hidden="true">→</span></Link>
      </div>
    </section>
  );
}
