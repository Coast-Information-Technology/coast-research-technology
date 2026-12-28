import Link from "next/link";
import type { Metadata } from "next";
import gapStyles from "./capability-gap.module.css";

export const metadata: Metadata = {
  title: "About Coast Research Technology | Systems Engineering & Capability",
  description: "Discover why Coast Research Technology develops people, systems, and technical capability through engineering, implementation, projects, and structured learning.",
  alternates: { canonical: "https://coastresearchtechnology.com/about" },
  openGraph: { title: "About Coast Research Technology", description: "A systems engineering company built to develop capability.", url: "https://coastresearchtechnology.com/about", type: "website" },
};

const model = [
  { heading: "Develop Capability", body: "CRT develops technical capability through structured learning, implementation, engineering practice, projects, review, correction, and system delivery.", href: "/training", cta: "Explore Training" },
  { heading: "Demonstrate Capability", body: "Capability must be demonstrated through practical implementation, systems thinking, real-world engineering, and measurable work.", href: "/systems-engineering", cta: "Explore Engineering" },
  { heading: "Extend Capability", body: "CRT extends capability into organizations, industries, and communities through talent development, project experience, professional growth, and technical contribution.", href: "/talent", cta: "Explore Talent" },
];
const principles = [
  ["Capability Is Built Through Practice", "Technical capability is developed through repetition, implementation, correction, review, and delivery. Exposure alone is not enough."],
  ["Systems Thinking Matters", "Technology should be understood as systems, relationships, workflows, and outcomes—not merely tools and code."],
  ["Implementation Creates Understanding", "People understand technology more deeply when they build, test, improve, and deliver real solutions."],
  ["Engineering Requires Discipline", "Quality systems are rarely produced by talent alone. They are produced through discipline, structure, review, and continuous improvement."],
  ["Capability Creates Value", "The purpose of capability is not knowledge accumulation. The purpose of capability is creating value for people, organizations, and society."],
] as const;
const practice = [
  { name: "Training", body: "Structured learning supported by implementation, review, correction, repetition, projects, and system delivery.", href: "/training" },
  { name: "Engineering", body: "Real-world systems engineering that applies capability to practical organizational challenges.", href: "/systems-engineering" },
  { name: "Projects", body: "Evidence of capability demonstrated through implementation, systems thinking, engineering practice, and delivery.", href: "/projects" },
  { name: "Talent Development", body: "A pathway for capability strengthened through implementation, evidence, project experience, and continuous growth.", href: "/talent" },
  { name: "Verification", body: "Systems that help validate credentials, confirm affiliations, and provide approved capability evidence where applicable.", href: "/verification" },
];
const future = [
  ["Advanced Capability Development", "More specialized areas of systems architecture, security, artificial intelligence, infrastructure, and advanced technical practice."],
  ["Systems Engineering Excellence", "Strengthening the ability to design, improve, and support systems that solve meaningful problems."],
  ["Research & Exploration", "Curiosity, experimentation, investigation, and discovery connected to practical understanding."],
  ["Talent Development Pipeline", "A pathway from learning to implementation, from implementation to evidence, and from evidence to contribution."],
  ["Trust & Verification Infrastructure", "Systems supporting verification, transparency, and evidence-based recognition of achievement."],
] as const;
const members = [
  ["Toluwalope Coast", "Founder & Managing Director", "Strategic direction for CRT's capability-development mission, systems engineering activities, institutional growth, and long-term vision."],
  ["Micheal / Segun", "Technical Team", "Software development, implementation, engineering initiatives, projects, and capability development."],
  ["Al-Amin (IQRA)", "Technical Team", "Software development, systems implementation, engineering initiatives, project execution, and capability development."],
  ["Ifeoluwa Ayankojo (Ife)", "Operations & Student Support", "Communication, student engagement, customer relations, administrative coordination, and operational support."],
] as const;
function Heading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return <div className="mb-10"><p className="text-xs font-bold tracking-[.23em] uppercase text-purple-700">{eyebrow}</p><h2 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">{children}</h2></div>;
}
export default function AboutPage() {
  return <main className="bg-white text-slate-900">
    <section className="bg-slate-950 px-6 pb-24 pt-40 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-bold uppercase tracking-[.25em] text-purple-200">ABOUT COAST RESEARCH TECHNOLOGY</p>
        <h1 className="mt-6 max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">A Systems Engineering Company Built To Develop Capability.</h1>
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-200">Coast Research Technology develops people, systems, and technical capability through structured learning, engineering practice, implementation, project work, and real-world problem solving.</p>
        <div className="mt-9 flex flex-wrap gap-4"><Link href="/training" className="rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100">Explore Training →</Link><Link href="/systems-engineering" className="rounded-md border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">Explore Systems Engineering →</Link></div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <Heading eyebrow="The capability gap">Why CRT Exists</Heading>
      <div className={gapStyles.layout}>
        <p className={`${gapStyles.statement} text-3xl font-semibold tracking-tight text-purple-900 md:text-5xl`}>Technology is everywhere.<br/>Capability is not.</p>
        <div className={`${gapStyles.copy} space-y-4 text-lg leading-relaxed text-slate-700`}><p>Technology continues to shape industries, organizations, and everyday life.</p><p>Yet many people are exposed to technology without developing the capability required to understand, build, improve, and sustain real systems.</p><p>Organizations face a similar challenge. They often need people who can think through problems, structure solutions, and implement systems that create lasting value.</p><p>CRT exists to help close that gap.</p><p>Through engineering practice, implementation-focused learning, project delivery, and technical capability development, CRT helps individuals and organizations move beyond exposure into capability.</p></div>
        <ol className={gapStyles.journey} role="list">
          <li className={gapStyles.step}>
            <span className={gapStyles.icon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <rect x="3" y="4.5" width="18" height="13" rx="2" /><path d="M8 9l3 2.5L8 14m5 0h3M7 21h10m-5-3.5V21" />
              </svg>
            </span>
            <p>Many people learn technology.</p>
          </li>
          <li className={gapStyles.step}>
            <span className={gapStyles.icon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <rect x="9" y="3" width="6" height="5" rx="1" /><rect x="2.5" y="16" width="6" height="5" rx="1" /><rect x="15.5" y="16" width="6" height="5" rx="1" /><path d="M12 8v4M5.5 16v-4h13v4" />
              </svg>
            </span>
            <p>Fewer learn systems.</p>
          </li>
          <li className={gapStyles.step}>
            <span className={gapStyles.icon} aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" focusable="false">
                <path d="m12 2 9 5-9 5-9-5 9-5Zm-9 10 9 5 9-5M3 17l9 5 9-5" />
              </svg>
            </span>
            <p>Even fewer learn how to build them.</p>
          </li>
        </ol>
      </div>
    </section>
    <section className="bg-slate-50 px-6 py-20 lg:px-8"><div className="mx-auto max-w-7xl">
      <Heading eyebrow="Develop → Demonstrate → Extend">How CRT Creates Value</Heading>
      <div className="grid gap-5 md:grid-cols-3">{model.map((item,i)=><article key={item.heading} className="flex flex-col rounded-lg border border-slate-200 bg-white p-7"><p className="text-sm font-bold text-purple-700">0{i+1}</p><h3 className="mt-5 text-2xl font-semibold">{item.heading}</h3><p className="mt-4 flex-1 leading-relaxed text-slate-700">{item.body}</p><Link href={item.href} className="mt-7 font-semibold text-purple-800 hover:underline">{item.cta} →</Link></article>)}</div>
      <p className="mt-9 max-w-4xl text-xl font-medium">Capability is not the result of exposure. Capability is the result of practice, implementation, review, correction, and delivery.</p>
    </div></section>
    <section id="philosophy" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-20 lg:px-8"><Heading eyebrow="Our principles">What We Believe About Capability Development</Heading><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{principles.map(([name,body],i)=><article key={name} className="rounded-lg border border-slate-200 p-6"><p className="text-sm text-purple-800">0{i+1}</p><h3 className="mt-4 text-xl font-semibold">{name}</h3><p className="mt-3 leading-relaxed text-slate-700">{body}</p></article>)}</div></section>
    <section className="bg-purple-50 px-6 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><Heading eyebrow="Practical expression">Capability In Practice</Heading><p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-700">Capability is not developed through information alone. It is developed through implementation, review, correction, repetition, project work, engineering practice, and real-world application.</p><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{practice.map(item=><Link href={item.href} key={item.name} className="rounded-lg bg-white p-7 shadow-sm hover:ring-2 hover:ring-purple-300"><h3 className="text-xl font-semibold">{item.name}</h3><p className="mt-3 text-slate-700">{item.body}</p><span className="mt-6 inline-block font-semibold text-purple-800">Explore →</span></Link>)}</div><p className="mt-8 text-lg font-semibold">Training, engineering, projects, talent, and verification are not separate services. They are expressions of CRT's capability-development philosophy.</p></div></section>
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8"><Heading eyebrow="Our long-term direction">What CRT Is Building Toward</Heading><p className="mb-9 max-w-3xl text-lg text-slate-700">CRT is building an environment where technical capability can be developed, demonstrated, extended into the world, and trusted through evidence.</p><div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{future.map(([name,body])=><article key={name} className="border-l-4 border-purple-700 bg-slate-50 p-6"><h3 className="text-lg font-semibold">{name}</h3><p className="mt-3 leading-relaxed text-slate-700">{body}</p></article>)}</div><div className="mt-10 rounded-xl border border-purple-200 bg-purple-50 p-7 md:p-9" aria-labelledby="coast-opportunities-heading">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-purple-800">Talent development and opportunity</p>
        <h3 id="coast-opportunities-heading" className="mt-3 text-2xl font-semibold tracking-tight text-slate-950 md:text-3xl">From Learning to Real Opportunities</h3>
        <div className="mt-5 max-w-4xl space-y-4 leading-relaxed text-slate-800">
          <p>CRT is part of a wider group of Coast businesses working across technology and other industries.</p>
          <p>This gives us an opportunity to connect technical training with real business needs. Where suitable roles are available, selected CRT trainees and graduates may be considered for work or projects within these businesses.</p>
          <p>Selection is not automatic. Coast companies assess each person&apos;s practical skills, potential, readiness, and suitability for the opportunity. Individuals are also free to decide whether they want to participate.</p>
          <p><strong>Our goal is not to train people for Coast companies alone.</strong> We want people to develop the ability to build their own businesses, work independently, contribute to other organizations, or explore opportunities within the Coast group.</p>
          <p>What matters most is that they have the knowledge, skills, and confidence to make meaningful contributions wherever they choose to work.</p>
        </div>
      </div><p className="mt-8 text-lg font-semibold">CRT is not building for attention. CRT is building for capability, impact, and long-term value.</p></section>
    <section className="bg-slate-50 px-6 py-20 lg:px-8"><div className="mx-auto max-w-7xl"><Heading eyebrow="Our people">Built By People Who Practice What They Teach</Heading><p className="mb-10 max-w-3xl text-lg leading-relaxed text-slate-700">CRT's capability-development philosophy is supported by people who contribute to learning, implementation, engineering practice, project delivery, student development, and continuous improvement.</p><div className="grid gap-4 sm:grid-cols-2">{members.map(([name,role,body])=><article key={name} className="rounded-lg border border-slate-200 bg-white p-7"><h3 className="text-xl font-semibold">{name}</h3><p className="mt-1 text-sm font-semibold text-purple-800">{role}</p><p className="mt-4 text-slate-700">{body}</p></article>)}</div><p className="mt-8 text-sm font-semibold uppercase tracking-wider text-slate-600">Practice · Implementation · Review · Correction · Engineering · Continuous Improvement</p></div></section>
    <section className="bg-slate-950 px-6 py-20 text-white lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-widest text-purple-200">Move forward with CRT</p><h2 className="mt-4 text-4xl font-semibold md:text-5xl">Build Capability. Build Systems. Create Value.</h2><p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-200">Whether you are looking to develop technical capability, build meaningful systems, explore evidence of implementation, discover talent, verify credentials, or collaborate with CRT, there is a pathway designed to help you move forward.</p><div className="mt-8 flex flex-wrap gap-3">{([["Develop Capability","/training"],["Build Systems","/systems-engineering"],["Explore Evidence","/projects"],["Discover Talent","/talent"],["Contact CRT","/contact"]] as const).map(([name,href])=><Link key={name} href={href} className="rounded-md border border-white/40 px-5 py-3 font-semibold hover:bg-white/10">{name} →</Link>)}</div></div></section>
  </main>;
}
