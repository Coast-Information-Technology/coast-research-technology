import {socialPreview} from "@/lib/share-image";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Coast Research Technology | Systems Engineering & Capability",
  description: "Discover why Coast Research Technology develops people, systems, and technical capability through engineering, implementation, projects, and structured learning.",
  alternates: { canonical: "https://coastresearchtechnology.com/about" },
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/about")]},
    openGraph: { images: [socialPreview("/about")],  title: "About Coast Research Technology", description: "A systems engineering company built to develop capability.", url: "https://coastresearchtechnology.com/about", type: "website" },
};

const model = [
  { heading: "Develop Capability", body: "CRT develops technical capability through structured learning, implementation, engineering practice, projects, review, correction, and system delivery.", href: "/training", cta: "Explore Training" },
  { heading: "Demonstrate Capability", body: "CRT independently designs, builds, maintains, and improves technology systems for businesses and organizations across Nigeria and the United Kingdom.", href: "/systems-engineering", cta: "Explore Engineering" },
  { heading: "Extend Capability", body: "CRT extends capability into organizations, industries, and communities through talent development, project experience, professional growth, and technical contribution.", href: "/talent", cta: "Explore Talent" },
];
const principles = [
  ["Capability Is Built Through Practice", "Technical capability is developed through repetition, implementation, correction, review, and delivery. Exposure alone is not enough."],
  ["Systems Thinking Matters", "Technology should be understood as systems, relationships, workflows, and outcomes—not merely tools and code."],
  ["Implementation Creates Understanding", "People understand technology more deeply when they build, test, improve, and deliver real solutions."],
  ["Engineering Requires Discipline", "We test what each person should be able to do and what should stay private. An instructor can record attendance without needing access to a student’s payment history."],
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
  {
    name: "Toluwalope Rodney Coast", initials: "TC",
    photo: "/team/toluwalope-rodney-coast.jpeg",
    role: "Managing Director / CEO", secondary: "Founder",
    body: "Toluwalope sets the direction for CRT’s engineering projects, training programmes and long-term growth."
  },
  {
    name: "Martins Olumide Adeyeni (Marthado)", initials: "MA",
    role: "Technology & Operations Manager", secondary: "Training Instructor",
    body: "Martins coordinates CRT’s technology and day-to-day operations. He also guides students through practical assignments and project work.",
    photo: "/team/martins-olumide-adeyeni.webp"
  },
  {
    name: "Segun Michael Adeleke (Shege)", initials: "SA",
    photo: "/team/segun-michael-adeleke.jpeg",
    role: "Project Lead", secondary: "Training Instructor",
    body: "Segun leads project delivery and teaches students how to plan, build and test software."
  },
  {
    name: "Al-amin Akanji Ibrahim (Iqra)", initials: "AI",
    photo: "/team/al-amin-akanji-ibrahim.webp",
    role: "Design Lead", secondary: "Training Instructor",
    body: "Al-amin leads design work and helps students turn user needs into practical designs for their projects."
  }
];
function Heading({ eyebrow, children }: { eyebrow: string; children: React.ReactNode }) {
  return <div className="mb-10"><p className="text-xs font-bold tracking-[.23em] uppercase text-purple-700">{eyebrow}</p><h2 className="mt-3 max-w-4xl text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">{children}</h2></div>;
}
export default function AboutPage() {
  return <main id="main-content" tabIndex={-1} className="bg-white text-slate-900">
    <section className="bg-slate-950 px-6 pb-24 pt-40 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-x-10 lg:grid-cols-[1.5fr_1fr]"><div className="min-w-0 lg:self-end">
        <p className="text-xs font-bold uppercase tracking-[.25em] text-purple-200">ABOUT COAST RESEARCH TECHNOLOGY</p>
        <h1 className="mt-6 max-w-5xl text-4xl font-semibold tracking-tight md:text-6xl">A Systems Engineering Company Built To Develop Capability.</h1>
      </div>
      <svg viewBox="0 0 400 300" aria-hidden="true" className="mx-auto w-full mt-6 max-w-[320px] lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:mt-0 lg:max-w-[390px] text-purple-300" fill="none" stroke="currentColor" strokeWidth="2">
          {[0,1,2].map(i=><g key={i} transform={"translate(0 "+(i*59)+")"}>
            <g className="motion-safe:animate-pulse" style={{animationDelay:i*0.5+"s",animationIterationCount:2}}>
              <path d="M34 92 200 15 366 92 200 169Z" fill="#301453" fillOpacity=".85"/>
              <path d="M34 92v12l166 77 166-77V92M200 169v12M113 55l166 78M122 133l166-77" opacity=".7"/>
              <circle cx="200" cy="92" r="7" fill="#fff"/>
            </g>
          </g>)}
        </svg>
      <div className="min-w-0 lg:self-start">
        <p className="mt-7 max-w-3xl text-lg leading-relaxed text-slate-200">Coast Research Technology develops people, systems, and technical capability through structured learning, engineering practice, implementation, project work, and real-world problem solving.</p>
        <div className="mt-9 flex flex-wrap gap-4"><Link href="/training" className="rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100">Explore Training →</Link><Link href="/systems-engineering" className="rounded-md border border-white/60 px-6 py-3 font-semibold text-white hover:bg-white/10">Explore Systems Engineering →</Link></div>
        </div>
        
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
      <Heading eyebrow="The capability gap">Why CRT Exists</Heading>
      <div className="grid gap-8 lg:grid-cols-2">
          <div>
        <p className="text-3xl font-semibold tracking-tight text-purple-900 md:text-5xl">Technology is everywhere.<br/>Capability is not.</p>
            <Image src="/media/about/crt-web-about-img-capability-workspace-refined.webp" width={1024} height={1024} sizes="(min-width: 1024px) 544px, 90vw" alt="A woman works on a laptop surrounded by digital displays." className="mx-auto mt-6 h-auto w-full max-w-lg rounded-xl" />
          </div>
        <div className="space-y-4 text-lg leading-relaxed text-slate-700"><p>Technology continues to shape industries, organizations, and everyday life.</p><p>Yet many people are exposed to technology without developing the capability required to understand, build, improve, and sustain real systems.</p><p>Organizations face a similar challenge. They often need people who can think through problems, structure solutions, and implement systems that create lasting value.</p><p>CRT exists to help close that gap.</p><p>Through engineering practice, implementation-focused learning, project delivery, and technical capability development, CRT helps individuals and organizations move beyond exposure into capability.</p></div>
      </div>
      <div className="mt-12 grid gap-4 rounded-xl bg-purple-50 p-7 text-center text-lg font-semibold text-purple-950 md:grid-cols-3"><p>Many people learn technology.</p><p>Fewer learn systems.</p><p>Even fewer learn how to build them.</p></div>
    </section>
    <section className="bg-slate-50 px-6 py-20 lg:px-8"><div className="mx-auto max-w-7xl">
      <Heading eyebrow="Develop → Demonstrate → Extend">How CRT Creates Value</Heading>
      <div className="grid gap-5 md:grid-cols-3">{model.map((item,i)=><article key={item.heading} className="relative flex flex-col rounded-lg border border-slate-200 bg-white p-7">{i<2&&<span aria-hidden="true" className="absolute -bottom-7 left-1/2 z-10 flex h-8 w-8 -translate-x-1/2 rotate-90 items-center justify-center rounded-full bg-purple-800 text-white md:-right-7 md:bottom-auto md:left-auto md:top-1/2 md:translate-x-0 md:rotate-0">→</span>}<p className="text-sm font-bold text-purple-700">0{i+1}</p><h3 className="mt-5 text-2xl font-semibold">{item.heading}</h3><p className="mt-4 flex-1 leading-relaxed text-slate-700">{item.body}</p><Link href={item.href} className="mt-7 font-semibold text-purple-800 hover:underline">{item.cta} →</Link></article>)}</div>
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
    <section id="founder" aria-labelledby="founder-heading" className="scroll-mt-24 bg-slate-950 px-6 py-16 text-white lg:px-8">
      <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[2fr_3fr] lg:gap-16">
        <Image src="/media/about/founder.webp" alt="Toluwalope Rodney Coast, founder of Coast Research Technology" width={940} height={1674} sizes="(min-width: 1024px) 420px, (min-width: 768px) 40vw, 85vw" className="mx-auto aspect-[4/5] w-full max-w-[420px] rounded-2xl object-cover object-[center_24%]" />
        <div>
          <h2 id="founder-heading" className="text-sm font-bold uppercase tracking-[.2em] text-purple-200">A message from the founder</h2>
          <p className="mt-6 text-3xl font-semibold leading-tight tracking-tight lg:text-4xl">When a system fails, where do you start looking?</p>
          <div className="mt-6 space-y-4 text-lg leading-8 text-slate-200">
            <p>That question has shaped the way I work. When a payment goes missing, for example, I want to know what the customer saw, what the application recorded and what the payment provider confirmed. Each tells part of the story.</p>
            <p>I founded CRT to give people the chance to develop that kind of judgement through practice. I want our students to be able to trace a problem, explain their decisions and show that their solution works. That is the same standard I expect of our engineering team.</p>
          </div>
          <p className="mt-7 font-semibold">Toluwalope Rodney Coast</p>
          <p className="mt-1 text-sm text-purple-200">Founder, Managing Director &amp; CEO</p>
        </div>
      </div>
    </section>
    <section id="team" className="scroll-mt-20 bg-slate-50 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="Our people">Built By People Who Practice What They Teach</Heading>
        <p className="mb-8 max-w-3xl text-lg leading-relaxed text-slate-700">
          The people who lead our projects, design our systems and manage our operations also help train our students.
        </p>
        <div className="grid gap-5 lg:grid-cols-2">
          {members.map(({name,initials,role,secondary,body,photo})=>(
            <article key={name} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {photo ? (
                  <Image src={photo} alt={name} width={128} height={128} unoptimized
                    className="h-32 w-32 shrink-0 rounded-2xl object-cover"/>
                ) : (
                  <div aria-hidden="true" className="grid h-32 w-32 shrink-0 place-items-center rounded-2xl bg-purple-50 text-3xl font-semibold tracking-wide text-purple-800">{initials}</div>
                )}
                <div>
                  <h3 className="text-xl font-semibold text-slate-950">{name}</h3>
                  <p className="mt-2 font-semibold text-purple-800">{role}</p>
                  <p className="mt-1 text-sm font-medium text-slate-600">{secondary}</p>
                </div>
              </div>
              <p className="mt-5 leading-7 text-slate-700">{body}</p>
            </article>
          ))}
        </div>
        <p className="mt-8 text-sm font-semibold uppercase tracking-wider text-slate-600">Practice · Implementation · Review · Correction · Engineering · Continuous Improvement</p></div></section>
    <section className="bg-slate-950 px-6 py-20 text-white lg:px-8"><div className="mx-auto max-w-7xl"><p className="text-sm font-bold uppercase tracking-widest text-purple-200">Move forward with CRT</p><h2 className="mt-4 text-4xl font-semibold md:text-5xl">Build Capability. Build Systems. Create Value.</h2><p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-200">Whether you are looking to develop technical capability, build meaningful systems, explore evidence of implementation, discover talent, verify credentials, or collaborate with CRT, there is a pathway designed to help you move forward.</p><div className="mt-8 flex flex-wrap gap-3">{([["Develop Capability","/training"],["Build Systems","/systems-engineering"],["Explore Evidence","/projects"],["Discover Talent","/talent"],["Contact CRT","/contact"]] as const).map(([name,href])=><Link key={name} href={href} className="rounded-md border border-white/40 px-5 py-3 font-semibold hover:bg-white/10">{name} →</Link>)}</div></div></section>
  </main>;
}
