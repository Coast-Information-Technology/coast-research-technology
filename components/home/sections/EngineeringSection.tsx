import Link from "next/link";
import { SectionHeading } from "../HomeUI";

const services = [
  ["Websites, Applications & Software Systems", "We create professional websites, mobile and web applications, customer portals, management dashboards, and complete business platforms."],
  ["Business Automation & Workflows", "We build systems that handle routine tasks such as bookings, approvals, payments, reporting, and business operations—with less manual work."],
  ["USSD Solutions", "We build services that let people access information, submit requests, and complete supported transactions using mobile short codes without internet access."],
  ["APIs & Systems Integration", "We connect software with banks, payment providers, communication services, and other platforms so operations and information work together securely."],
  ["Data & Systems Architecture", "We design how information, databases, business rules, and software components work together in reliable systems."],
  ["Cloud, Infrastructure & Deployment", "We configure and deploy the environments in which applications run and support their security, availability, and growth."],
  ["System Maintenance & Technical Support", "We supervise running systems, investigate problems, resolve technical incidents, maintain integrations, and improve applications over time."],
] as const;

const featured = [
  {title:"Asancha",sector:"Property technology · Intelligent platform",lead:"Intelligent Property Sourcing. Transparent, Intelligent Review.",description:"An AI-powered property ecosystem connecting owners, agents, sellers, investors and service providers. It brings together on-market, off-market and below-market-value opportunities, intelligent matching, transparent property reviews, verification, investment analysis and coordinated transactions.",focus:"Intelligent sourcing, transparent reviews, stakeholder collaboration, investment intelligence and verified property workflows.",slug:"asancha"},
  {title:"TechEdu Solution",sector:"Education & career technology",lead:"Connecting education, careers, and professional development.",description:"A complete platform engineered by CRT, connecting CareerConnect, AI-powered CV creation, automated bookings, classrooms, attendance tracking, Stripe payments, subscriptions, and flexible payment plans.",focus:"Custom platform modules, intelligent tools, learning operations, and automation.",slug:"techedu-solution"},
  {title:"SharpCredit",sector:"Financial technology · Automated lending",lead:"Automated lending with ongoing technical supervision.",description:"A primarily USSD-based lending platform supporting automated disbursements, repayment collections, customer tracking, reconciliation, and advanced reporting, with CRT providing continuing technical supervision.",focus:"USSD lending, collections, reconciliation, reporting, and production support.",slug:"sharpcredit"},
] as const;

export default function EngineeringSection() {
  return (
    <section className="bg-slate-50 px-6 py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Systems engineering" title="We Build Complete Technology Systems That Solve Real Problems." description="Every organization has different needs. CRT designs, builds, connects, and supports complete software solutions—from websites and business applications to intelligent platforms that coordinate complex operations." />
        <h3 className="mb-5 text-xl font-semibold text-slate-950">What we engineer</h3>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([title, description]) => <article key={title} className="rounded-xl border border-slate-200 bg-white p-6"><h4 className="font-semibold text-slate-950">{title}</h4><p className="mt-3 text-sm leading-7 text-slate-700">{description}</p></article>)}
        </div>
        <div className="mt-7"><Link href="/systems-engineering" className="font-semibold text-purple-800 hover:underline">Explore Systems Engineering <span aria-hidden="true">→</span></Link></div>
        <div className="mt-14 border-t border-slate-200 pt-10">
          <h3 className="text-2xl font-bold text-slate-950">Different Challenges. Purpose-Built Solutions.</h3>
          <p className="mt-3 max-w-3xl text-slate-700">Three examples of how CRT applies engineering to different industries and real operational needs.</p>
          <div className="mt-7 grid gap-5 lg:grid-cols-3">
            {featured.map((project) => (
              <article key={project.slug} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-purple-800">{project.sector}</p>
                <h4 className="mt-4 text-xl font-bold text-slate-950">{project.title}</h4>
                <p className="mt-2 font-semibold text-slate-800">{project.lead}</p>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-700">{project.description}</p>
                <p className="mt-4 text-xs leading-6 text-slate-600"><strong>Engineering focus:</strong> {project.focus}</p>
                <Link href={`/projects/${project.slug}`} className="mt-5 font-semibold text-purple-800 hover:underline">Explore project <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
          <div className="mt-8"><Link href="/projects" className="inline-flex rounded-lg bg-purple-800 px-6 py-3 font-semibold text-white hover:bg-purple-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-800">View all projects <span className="ml-2" aria-hidden="true">→</span></Link></div>
        </div>
      </div>
    </section>
  );
}
