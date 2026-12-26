import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Coast Research Technology | Systems Built. Capability Developed.",
  description:
    "Coast Research Technology develops technical capability through engineering, implementation, and practice. Explore training, systems engineering, projects, talent, and verification.",
  alternates: { canonical: "https://coastresearchtechnology.com/" },
  openGraph: {
    title: "Systems Built. Capability Developed. | Coast Research Technology",
    description:
      "Engineering, implementation, and practice that develop capability and build meaningful systems.",
    url: "https://coastresearchtechnology.com/",
    siteName: "Coast Research Technology",
    type: "website",
  },
};

const capabilities = [
  { title: "Develop Capability", description: "Structured technical training focused on implementation, projects, correction, and real-world problem solving.", label: "Explore Training", href: "/training", number: "01" },
  { title: "Demonstrate Capability", description: "Engineering work that applies technical capability to solve real-world problems.", label: "Explore Systems Engineering", href: "/systems-engineering", number: "02" },
  { title: "Extend Capability", description: "Approved and curated talent whose capability creates value within organizations and communities.", label: "Explore Talent", href: "/talent", number: "03" },
];

const disciplines = [
  ["Software Systems", "/training/software-development"],
  ["Cyber Security", "/training/cyber-security"],
  ["Data Science & AI", "/training/data-science-ai"],
  ["Data Analytics", "/training/data-analytics"],
  ["Database Administration", "/training/database-administration"],
  ["Mobile Application Development", "/training/mobile-development"],
] as const;

const engineering = ["Software Systems", "Automation & Workflows", "APIs & Integrations", "Infrastructure & Cloud"];
const evidence = [
  { title: "CRT Systems", description: "Evidence that CRT builds.", href: "/projects?category=crt" },
  { title: "Client Systems", description: "Evidence that CRT delivers.", href: "/projects?category=client" },
  { title: "Student Systems", description: "Evidence that CRT develops capability.", href: "/projects?category=student" },
  { title: "Research & Exploration", description: "Future", href: "/projects?category=research" },
];
const verification = [
  ["Certificate Verification", "/verify"],
  ["Public Verification Profiles", "/verification"],
  ["QR Verification", "/verification"],
  ["Capability Verification", "/verification"],
] as const;

function Action({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return (
    <Link
      href={href}
      className={
        secondary
          ? "inline-flex min-h-12 items-center justify-center rounded-md border border-purple-200 px-6 py-3 font-semibold text-purple-950 transition-colors hover:bg-purple-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
          : "inline-flex min-h-12 items-center justify-center rounded-md bg-purple-800 px-6 py-3 font-semibold text-white transition-colors hover:bg-purple-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-600"
      }
    >
      {children} <span aria-hidden="true" className="ml-2">→</span>
    </Link>
  );
}

function SectionHeading({ eyebrow, title, description, inverse = false }: { eyebrow: string; title: string; description?: string; inverse?: boolean }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className={inverse ? "mb-3 text-xs font-bold uppercase tracking-[0.25em] text-purple-200" : "mb-3 text-xs font-bold uppercase tracking-[0.25em] text-purple-700"}>{eyebrow}</p>
      <h2 className={inverse ? "text-3xl font-semibold tracking-tight text-white md:text-4xl" : "text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl"}>{title}</h2>
      {description && <p className={inverse ? "mt-5 text-lg leading-relaxed text-purple-100" : "mt-5 text-lg leading-relaxed text-slate-700"}>{description}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-white text-slate-900">
      <section className="relative isolate overflow-hidden bg-slate-950 pt-36 pb-24 text-white md:pt-44 md:pb-32" aria-labelledby="crt-home-heading">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(135deg, rgba(126,34,206,.3), transparent 55%), repeating-linear-gradient(0deg, transparent 0px, transparent 47px, rgba(255,255,255,.07) 48px), repeating-linear-gradient(90deg, transparent 0px, transparent 47px, rgba(255,255,255,.07) 48px)" }} />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <p className="mb-6 text-sm font-semibold tracking-[0.28em] text-purple-200">COAST RESEARCH TECHNOLOGY</p>
          <h1 id="crt-home-heading" className="max-w-5xl text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Systems Built.<br /><span className="text-purple-300">Capability Developed.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-slate-200 md:text-xl">
            Coast Research Technology develops capability through engineering, implementation, and practice—helping people and organizations build, improve, and sustain meaningful systems.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href="/training" className="inline-flex min-h-12 items-center rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore Training <span aria-hidden="true" className="ml-2">→</span></Link>
            <Link href="/systems-engineering" className="inline-flex min-h-12 items-center rounded-md border border-white/50 px-6 py-3 font-semibold text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">Explore Systems Engineering <span aria-hidden="true" className="ml-2">→</span></Link>
          </div>
          <div className="mt-16 flex flex-wrap gap-4 text-sm text-purple-200" aria-label="Our capability model">
            <span>Develop Capability</span><span aria-hidden="true">→</span><span>Demonstrate Capability</span><span aria-hidden="true">→</span><span>Extend Capability Into The World</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8" aria-labelledby="value-heading">
        <SectionHeading eyebrow="Our capability model" title="How CRT Creates Value" description="CRT develops capability, demonstrates capability through real-world implementation, and extends that capability into organizations, communities, and industries." />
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

      <section className="bg-purple-50 px-6 py-20 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20">
          <SectionHeading eyebrow="Why CRT exists" title="Technology Should Build Capability" />
          <div className="space-y-4 text-lg leading-relaxed text-slate-800">
            <p>Many people are exposed to technology.</p>
            <p>Few learn how to think through systems.</p>
            <p>Fewer still learn how to build them.</p>
            <p>Yet the world depends on people who can understand complexity, solve problems, and create systems that improve lives and organizations.</p>
            <p>CRT exists to help develop that capability.</p>
            <p>We focus on learning through implementation, projects, correction, engineering practice, and real-world problem solving.</p>
            <div className="pt-5"><Action href="/about">Learn About CRT</Action></div>
          </div>
        </div>
      </section>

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
            <p className="mt-3 max-w-2xl text-slate-700">Selected engineering work will appear here once approved project evidence is ready for publication.</p>
            <div className="mt-6"><Action href="/projects" secondary>View Projects</Action></div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading eyebrow="Evidence" title="Capability Demonstrated Through Evidence" description="Capability is best demonstrated through evidence. CRT showcases selected systems, implementations, engineering work, and capability artifacts that reflect technical thinking, problem solving, and real-world execution." />
        <div className="grid gap-4 md:grid-cols-4">
          {evidence.map((item) => (
            <Link key={item.title} href={item.href} className="rounded-lg border border-slate-200 p-6 hover:border-purple-500 hover:bg-purple-50">
              <h3 className="text-lg font-semibold">{item.title}</h3><p className="mt-3 text-slate-700">{item.description}</p><span className="mt-6 inline-block font-semibold text-purple-800">Explore →</span>
            </Link>
          ))}
        </div>
        <div className="mt-8"><Action href="/projects" secondary>View Projects</Action></div>
      </section>

      <section className="bg-purple-950 px-6 py-20 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Extend capability" title="Capability Extended Into The World" inverse description="Capability creates the greatest value when it is applied beyond the classroom, project environment, or training experience. CRT Talent represents approved and curated individuals who have demonstrated growth through implementation, projects, reviews, and practical technical development." />
          <ul className="flex flex-wrap gap-3">{["Opt-In", "Approved", "Curated", "Evidence-Based"].map((s) => <li key={s} className="rounded-full border border-purple-300 px-5 py-2 text-purple-100">{s}</li>)}</ul>
          <div className="mt-9"><Link href="/talent" className="inline-flex min-h-12 items-center rounded-md bg-white px-6 py-3 font-semibold text-purple-950 hover:bg-purple-100">Explore Talent →</Link></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <SectionHeading eyebrow="Trust and authenticity" title="Verification Backed By Evidence" description="Trust is strengthened through verification. CRT provides verification systems that help individuals, employers, institutions, recruiters, and organizations validate credentials, confirm affiliations, and review approved capability information where applicable." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{verification.map(([name, href]) => <Link key={name} href={href} className="rounded-lg border border-slate-200 p-6 font-semibold hover:border-purple-500 hover:bg-purple-50">{name} <span className="float-right text-purple-700" aria-hidden="true">↗</span></Link>)}</div>
        <p className="mt-6 text-sm font-medium text-slate-600">Authenticity · Identity · Affiliation · Capability · Evidence</p>
        <div className="mt-8"><Action href="/verify">Start Verification</Action></div>
      </section>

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
    </main>
  );
}
