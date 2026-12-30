import Link from "next/link";
import landing from "./engineering-landing.module.css";
import {EngineeringCTA,ServiceCards} from "@/components/EngineeringUI";
import {projects} from "@/lib/projects-data";

export const metadata={
  title:"Software Development & Systems Engineering in Ibadan | CRT",
  description:"Discuss a website, mobile app, business system, integration or AI project with Coast Research Technology in Ibadan, Nigeria.",
  alternates:{canonical:"/systems-engineering"}
};

export default function Engineering(){
  return <main id="main-content" className="bg-white pt-20 text-slate-950">
    <section className="bg-gradient-to-br from-slate-950 via-purple-950 to-purple-900 text-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-5 lg:px-8 lg:py-24">
        <div className="lg:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[.22em] text-purple-200">Systems engineering · Ibadan, Nigeria</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Software built around how your business works.</h1>
          <p className="my-7 max-w-xl text-lg leading-8 text-purple-100">Tell us what slows your team down or what your customers need to do. We’ll help you decide what to build, what to connect and what to improve.</p>
          <EngineeringCTA/>
        </div>
        <aside className="rounded-3xl border border-white/20 bg-white/10 p-7 lg:col-span-2">
          <h2 className="mb-5 text-sm font-bold uppercase tracking-widest text-purple-200">Where are you starting?</h2>
          {[["I need a new application","/systems-engineering/web-application-development"],["My team relies on spreadsheets","/systems-engineering/business-systems"],["We repeat the same tasks every day","/systems-engineering/business-automation"],["Our software needs support","/systems-engineering/software-maintenance"]].map(([label,url])=><Link key={url} href={url} className="flex justify-between gap-3 border-t border-white/20 py-4 font-medium hover:text-purple-200">{label}<span aria-hidden="true">↗</span></Link>)}
        </aside>
      </div>
    </section>
    <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-8">
      <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Engineering services</h2>
      <p className="mb-8 mt-4 max-w-3xl leading-7 text-slate-700">Choose the closest match to see an example, typical requirements and pricing. A single project can combine several services.</p>
      <ServiceCards/>
    </section>
      <section id="approach" className="scroll-mt-20 bg-purple-50">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-purple-800">
            Our engineering approach
          </p>
          <h2 className="text-3xl font-semibold">
            From a business problem to a working system
          </h2>
          <p className="mt-4 max-w-3xl leading-7 text-slate-700">
            Your team knows the business. Our engineers test assumptions with
            you, explain technical trade-offs and recommend a way forward. You
            decide which approach fits your priorities.
          </p>
          <ol className={landing.process}>
            {[
              [
                "Understand the business",
                "Trace one real task. Identify who makes each decision, where information changes hands and what causes delays.",
              ],
              [
                "Compare solutions",
                "Consider repairing an existing system, connecting services or building something new. Weigh the benefits of automation or AI against the cost of errors and human oversight.",
              ],
              [
                "Agree on requirements",
                "Record the scope, exclusions, responsibilities and acceptance checks in a software requirements specification. Review the cost estimate and proposed delivery stages together.",
              ],
              [
                "Design and build",
                "Plan how people, records and services connect. Address accessibility, privacy and access controls, then review working features with your team.",
              ],
              [
                "Test the difficult cases",
                "Rehearse interruptions, rejected requests and recovery alongside normal use. Check the results against the agreed requirements before release.",
              ],
              [
                "Launch and hand over",
                "Agree on deployment, documentation, training and who will operate the system. Set out support responsibilities and recurring costs.",
              ],
            ].map(([title, line], i) => (
              <li className={landing.stage} key={title}>
                <span className={landing.ordinal}>
                  0{i + 1}
                </span>
                <h3 className={landing.stageTitle}>{title}</h3>
                <p className={landing.stageCopy}>{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className={landing.payment}>
        <div className={landing.paymentIntro}>
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">
            An example from everyday operations
          </p>
          <h2 className="mt-4 text-3xl font-semibold">
            A customer paid. Why does the order still say unpaid?
          </h2>
          <p className="mt-5 leading-7 text-slate-700">
            Support sees an unpaid order. Finance sees a payment. Before
            changing the checkout, we would trace the order reference across the
            application, payment provider and internal records.
          </p>
        </div>
        <div className={landing.verification}>
          <h3 className="text-xl font-semibold">
            What the team needs to verify
          </h3>
          <ul className={landing.questions}>
            <li>
              Can staff distinguish a delayed update from a failed payment?
            </li>
            <li>Can a repeated message create a second order?</li>
            <li>Who reviews unmatched payments and records the decision?</li>
          </ul>
          <Link
            className="font-semibold text-purple-200 underline underline-offset-4"
            href="/systems-engineering/api-development-integration"
          >
            Explore API integration →
          </Link>
        </div>
      </section>
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <h2 className="text-3xl font-semibold">See the work behind the services</h2>
      <div className="my-8 grid gap-5 md:grid-cols-3">{projects.slice(0,3).map(p=><Link key={p.slug} className="rounded-2xl border p-6 hover:border-purple-500" href={"/projects/"+p.slug}><span className="text-sm text-purple-800">{p.industry}</span><h3 className="my-3 text-xl font-semibold">{p.name} ↗</h3><p className="leading-7">{p.headline}</p></Link>)}</div>
      <h2 className="mt-14 text-2xl font-semibold">Have a process you’d like us to look at?</h2>
      <p className="my-5">A short description is enough to start. Leave private customer data and access credentials out of your enquiry.</p>
      <EngineeringCTA/>
    </section>
  </main>;
}
