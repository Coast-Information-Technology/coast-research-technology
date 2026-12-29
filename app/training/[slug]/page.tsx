import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { programBySlug, programs, trainingPolicy } from "@/lib/training-programs";

type Props = { params: { slug: string } };
const base = "https://coastresearchtechnology.com";

export function generateStaticParams() {
  return programs.map(({slug})=>({slug}));
}
export function generateMetadata({ params }: Props): Metadata {
  const program = programBySlug[params.slug];
  if (!program) return { title: "Program Not Found | CRT", robots: { index: false } };
  const url = `${base}/training/${program.slug}`;
  const description = `${program.title} training at Coast Research Technology, Ibadan. Learn through systems thinking, real projects, technical reviews, and practical implementation.`;
  return {
    title: `${program.title} Training in Ibadan | CRT`,
    description,
    alternates: { canonical: url },
    openGraph: { title: `${program.title} | Coast Research Technology`, description, url, type: "website" },
    // Editorial QA still required before production publication.
    robots: { index: false, follow: true },
  };
}
function ListSection({ eyebrow, title, items, id }: { eyebrow: string; title: string; items: string[]; id: string }) {
  return <section id={id} aria-labelledby={`${id}-title`} className="border-b border-slate-200 py-12">
    <p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">{eyebrow}</p>
    <h2 id={`${id}-title`} className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">{title}</h2>
    <ul className="mt-6 grid gap-3 sm:grid-cols-2">{items.map(item=><li key={item} className="rounded-lg border border-slate-200 bg-white px-5 py-4 text-slate-800">{item}</li>)}</ul>
  </section>;
}
const projectExamples:Record<string,string>={
  "software-development": "Build a business application for assigning tasks, managing employee access and generating reports. Demonstrate how a manager can follow a task from assignment to completion.",
  "cyber-security": "Review a simulated incident in a supervised training environment. Document the evidence, identify the risks and explain how the organisation could improve its protections.",
  "data-analytics": "Turn sales and customer records into an interactive dashboard. Clean the data, explain why sales changed and present recommendations to a business owner.",
  "data-science-ai": "Use historical orders to forecast demand. Compare your forecast with actual results and explain when the business should be cautious about relying on it.",
  "database-administration": "Design a database for stock and orders, set access permissions and demonstrate how you would recover the records after a simulated failure.",
  "mobile-development": "Build a service booking app that lets customers choose a time, change a reservation and receive updates. Show what happens if a slot is already booked."
};

export default function ProgramPage({ params }: Props) {
  const program = programBySlug[params.slug];
  if (!program) notFound();
  const inquiry = `/contact?inquiry=training&program=${encodeURIComponent(program.slug)}#start-conversation`;
  const url = `${base}/training/${program.slug}`;
  const breadcrumb = {
    "@context":"https://schema.org", "@type":"BreadcrumbList",
    itemListElement:[
      {"@type":"ListItem",position:1,name:"Home",item:base+"/"},
      {"@type":"ListItem",position:2,name:"Training",item:base+"/training"},
      {"@type":"ListItem",position:3,name:program.title,item:url}
    ]
  };
  return <main id="main-content" className="bg-slate-50 text-slate-900">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(breadcrumb).replace(/</g,"\\u003c")}} />
    <div className="bg-slate-950 px-6 pb-20 pt-36 text-white lg:px-8">
      <div className="mx-auto max-w-6xl">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-purple-100">
          <ol className="flex flex-wrap items-center gap-2"><li><Link href="/" className="underline-offset-4 hover:underline">Home</Link></li><li aria-hidden="true">/</li><li><Link href="/training" className="underline-offset-4 hover:underline">Training</Link></li><li aria-hidden="true">/</li><li aria-current="page">{program.title}</li></ol>
        </nav>
        <p className="text-sm font-bold uppercase tracking-[.22em] text-purple-200">CRT Professional Capability Development</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight md:text-6xl">{program.title}</h1>
        <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-200">{program.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link className="rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href={inquiry}>Ask About This Programme →</Link>
          <Link className="rounded-md border border-slate-300 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white" href="#coverage">Explore Coverage →</Link>
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-6xl px-6 pb-20 lg:px-8">
      <section aria-labelledby="programme-details" className="py-10">
        <h2 id="programme-details" className="text-xl font-semibold">Programme at a glance</h2>
        <dl className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {([
            ["Duration",trainingPolicy.professionalDuration],["Mode",trainingPolicy.delivery],
            ["Schedule",trainingPolicy.days],["Requirements",trainingPolicy.laptop],
            ["Learning",trainingPolicy.projects],["Tuition",trainingPolicy.prices]
          ] as const).map(([term,definition])=><div key={term} className="rounded-lg border border-slate-200 bg-white p-5"><dt className="text-sm font-semibold text-purple-800">{term}</dt><dd className="mt-2 leading-relaxed">{definition}</dd></div>)}
        </dl>
      </section>
      <section aria-labelledby="identity-title" className="border-b border-slate-200 pb-12">
        <p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">Professional Identity</p>
        <h2 id="identity-title" className="mt-3 text-3xl font-semibold">{program.identity}</h2>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-slate-700">{program.intro}</p>
      </section>
      <ListSection eyebrow="Learner fit" title="Who This Pathway Is For" items={program.audience} id="audience" />
      <section aria-labelledby="purpose-title" className="border-b border-slate-200 py-12"><p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">Purpose</p><h2 id="purpose-title" className="mt-3 text-3xl font-semibold">What This Programme Is Designed To Develop</h2><p className="mt-5 max-w-4xl text-lg text-slate-700">{program.purpose}</p></section>
      <ListSection eyebrow="Capabilities" title="Capability Developed" items={program.capabilities} id="capabilities" />
      <ListSection eyebrow="Progression" title="Professional Progression Path" items={program.progression} id="progression" />
      <ListSection eyebrow="Curriculum scope" title="CRT Coverage" items={program.coverage} id="coverage" />
      <section aria-labelledby="project-title" className="border-b border-slate-200 py-12"><p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">Practice and evidence</p><h2 id="project-title" className="mt-3 text-3xl font-semibold">What Could You Work On?</h2><p className="mt-5 max-w-4xl text-lg text-slate-700">{projectExamples[program.slug] || program.project}</p><p className="mt-3 text-sm text-slate-600">This is an example. Your instructor will confirm the project for your class.</p></section>
      <section aria-labelledby="growth-title" className="border-b border-slate-200 py-12"><p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">Continued Development</p><h2 id="growth-title" className="mt-3 text-3xl font-semibold">Future Growth</h2><p className="mt-5 max-w-4xl text-lg text-slate-700">{program.growth}</p></section>
      <section aria-labelledby="perspective-title" className="border-b border-slate-200 py-12"><p className="text-sm font-bold uppercase tracking-[.2em] text-purple-800">CRT Perspective</p><h2 id="perspective-title" className="mt-3 text-3xl font-semibold">Our Approach To {program.title}</h2><blockquote className="mt-6 border-l-4 border-purple-700 bg-purple-50 px-6 py-5 text-xl leading-relaxed text-purple-950">{program.perspective}</blockquote></section>
      <section aria-labelledby="faq-title" className="border-b border-slate-200 py-12"><h2 id="faq-title" className="text-3xl font-semibold">Admissions and Learning Requirements</h2>
        <dl className="mt-6 grid gap-5 md:grid-cols-2">{([
          ["Is training online?",trainingPolicy.delivery+"; "+trainingPolicy.days+"."],
          ["Do I need a computer?",trainingPolicy.laptop+"."],
          ["Will I work on projects?",trainingPolicy.projects+"."],
          ["Will I receive a certificate?",trainingPolicy.certificate+"."],
          ["Can I pay in installments?",trainingPolicy.prices+"."],
          ["When does the next cohort begin?",trainingPolicy.schedule+"."],
        ] as const).map(([q,a])=><div key={q} className="rounded-lg border border-slate-200 bg-white p-6"><dt className="font-semibold">{q}</dt><dd className="mt-3 text-slate-700">{a}</dd></div>)}</dl>
      </section>
      <section aria-labelledby="cta-title" className="mt-12 rounded-xl bg-purple-950 p-8 text-white md:p-12"><p className="text-sm font-bold uppercase tracking-[.2em] text-purple-200">Take the next step</p><h2 id="cta-title" className="mt-4 text-3xl font-semibold">Develop Capability Through {program.title}</h2><p className="mt-4 max-w-3xl leading-relaxed text-purple-100">Talk to CRT about entry requirements, available intake, the full curriculum, programme fees and the next stage of your technical development.</p><div className="mt-8 flex flex-wrap gap-3"><Link className="rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100" href={inquiry}>Make a Training Inquiry →</Link><Link href="/training#programmes" className="rounded-md border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10">Compare Programmes →</Link></div></section>
    </div>
  </main>;
}
