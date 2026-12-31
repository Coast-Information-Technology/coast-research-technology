import ProjectMedia from "@/components/projects/ProjectMedia";
import Link from "next/link";
import { SectionHeading } from "../HomeUI";

const categories = [
  {title:"CRT & Coast Systems",description:"Explore CRT engineering initiatives and approved Coast ecosystem systems, including CoastLink24 and Coast Infrastructure Systems Limited.",href:"/projects?category=coast#crt-coast-systems"},
  {title:"Client Projects",description:"Discover solutions created for organizations—from professional websites to complete applications, automation, and long-term technical support.",href:"/projects?category=client"},
  {title:"Student Projects",description:"Explore DailyClose for small business sales reconciliation and PadeeSpace for collaborative learning. See what each contributor built.",href:"/projects?category=student#crt-coast-systems"},
];

export default function EvidenceSection() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <SectionHeading eyebrow="Our work and evidence" title="Real Work. Practical Solutions. Demonstrated Capability." description="Technology is best understood through what it makes possible. Explore the systems we engineer, the solutions we deliver for organizations, and the practical work that demonstrates growing technical capability." />
      <div className="grid gap-5 md:grid-cols-3">
        {categories.map((item) => (
          <Link key={item.title} href={item.href} className="flex flex-col rounded-xl border border-slate-200 p-6 transition-colors hover:border-purple-500 hover:bg-purple-50/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">
            <ProjectMedia slug={item.title==="Student Projects"?"dailyclose":item.title==="Client Projects"?"hysync-global":"coast-infrastructure-systems"} title={item.title} />
            <h3 className="text-lg font-semibold text-slate-950">{item.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-7 text-slate-700">{item.description}</p>
            <span className="mt-6 font-semibold text-purple-800">Explore <span aria-hidden="true">→</span></span>
          </Link>
        ))}
      </div>
      <div className="mt-8 rounded-xl bg-slate-50 p-6">
        <h3 className="text-lg font-semibold text-slate-950">Beyond the finished product</h3>
        <p className="mt-2 max-w-3xl leading-7 text-slate-700">A project is more than a screenshot. Where appropriate, we show the problem it addresses, how the system works, and what its implementation demonstrates—while respecting client confidentiality.</p>
      </div>
      <div className="mt-8"><Link href="/projects" className="font-semibold text-purple-800 hover:underline">Explore our projects <span aria-hidden="true">→</span></Link></div>
    </section>
  );
}
