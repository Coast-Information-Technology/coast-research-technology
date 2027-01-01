import {socialPreview} from "@/lib/share-image";
import WorkExample from "@/components/WorkExample";
import ProjectMedia from "@/components/projects/ProjectMedia";
import MediaFilm from "@/components/MediaFilm";
import Link from "next/link";
import { EngineeringCTA, ServiceCards } from "@/components/EngineeringUI";
import { projects } from "@/lib/projects-data";

export const metadata = {
  twitter: {card:"summary_large_image" as const,images:[socialPreview("/systems-engineering")]},
    openGraph: { url:"/systems-engineering",  images: [socialPreview("/systems-engineering")] },
  
  title: "Software Development & Systems Engineering in Ibadan | CRT",
  description:
    "Based in Ibadan, CRT designs, builds and maintains secure software for organisations across Nigeria and the United Kingdom.",
  alternates: { canonical: "/systems-engineering" },
};

export default function Engineering() {
  return (
    <main id="main-content" className="bg-white pt-20 text-slate-950">
      <section className="bg-gradient-to-br from-slate-950 via-purple-950 to-purple-900 text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-5 lg:px-8 lg:py-24">
          <div className="lg:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[.22em] text-purple-200">
              Based in Ibadan · Available worldwide
            </p>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Systems engineering for the way your business works.
            </h1>
            <p className="my-7 max-w-xl text-lg leading-8 text-purple-100">
              We design, build and maintain systems for organisations across Nigeria and the United Kingdom. Show us where a task slows down or a customer gets stuck. We’ll trace the problem and help you decide what to change.
            </p>
            <EngineeringCTA />
            <div className="mt-7 max-w-xl">
              <MediaFilm film={{src:"/media/engineering/team-preview.mp4", poster:"/media/engineering/crt-development-team-original-poster.webp", label:"Inside the CRT development workspace"}} />
              <details><summary className="cursor-pointer text-sm font-semibold text-purple-100">Watch the full workspace tour · 45 seconds</summary>
              <video className="mt-3 w-full rounded-xl" controls playsInline preload="none" aria-label="Full tour of the CRT development workspace" src="/media/engineering/crt-development-team-original.mp4" /></details>
            </div>
            <a
              href="#services"
              className="mt-6 inline-block text-purple-200 underline underline-offset-4"
            >
              Browse all engineering services ↓
            </a>
          </div>
          <aside className="rounded-3xl border border-white/20 bg-white/10 p-7 lg:col-span-2">
            <h2 className="mb-5 text-sm font-bold uppercase tracking-widest text-purple-200">
              Where are you starting?
            </h2>
            {[
              [
                "I need a new application",
                "/systems-engineering/web-application-development",
              ],
              [
                "My team relies on spreadsheets",
                "/systems-engineering/business-systems",
              ],
              [
                "We repeat the same tasks every day",
                "/systems-engineering/business-automation",
              ],
              [
                "Our software needs support",
                "/systems-engineering/software-maintenance",
              ],
            ].map(([label, url]) => (
              <Link
                key={url}
                href={url}
                className="flex justify-between gap-3 border-t border-white/20 py-4 font-medium hover:text-purple-200"
              >
                {label}
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </aside>
        </div>
      </section>
      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-24 px-6 py-16 lg:px-8"
      >
        <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Engineering services
        </h2>
        <p className="mb-8 mt-4 max-w-3xl leading-7 text-slate-700">
          Choose the closest match to see an example, typical requirements and
          pricing. A single project can combine several services.
        </p>
        <ServiceCards />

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
          <div className="max-w-2xl"><WorkExample slug="architecture"/></div>
          <ol className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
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
              <li className="border-t border-purple-200 pt-5" key={title}>
                <span className="text-sm font-bold text-purple-800">
                  0{i + 1}
                </span>
                <h3 className="my-3 text-xl font-semibold">{title}</h3>
                <p className="leading-7 text-slate-700">{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-8 border-b border-slate-200 px-6 py-14 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">
            Payments and access control
          </p>
          <h2 className="mt-4 text-3xl font-semibold">
            A customer paid. Why does the order still say unpaid?
          </h2>
          <p className="mt-5 leading-7 text-slate-700">
            Support sees an unpaid order. Finance sees a payment. Before
            changing the checkout, we would trace the order reference across the
            application, payment provider and internal records.
          </p>
          <h3 className="mt-6 text-xl font-semibold">Who can issue a refund?</h3>
          <p className="mt-3 leading-7 text-slate-700">
            We take security as seriously as functionality. To balance security with ease of use, we match each check to the risk involved. A support agent can check a payment in one step, while a large refund may need a manager’s approval.
          </p>
        </div>
        <div className="rounded-2xl bg-slate-950 p-7 text-white">
          <h3 className="text-xl font-semibold">
            What the team needs to verify
          </h3>
          <ul className="my-5 list-disc space-y-3 pl-5 leading-6 text-slate-200">
            <li>
              Can staff distinguish a delayed update from a failed payment?
            </li>
            <li>Can a repeated message create a second order?</li>
            <li>Who can approve a refund, and where is that decision recorded?</li>
          </ul>
          <Link
            className="font-semibold text-purple-200 underline underline-offset-4"
            href="/systems-engineering/api-development-integration"
          >
            Explore API integration →
          </Link>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 pt-14 lg:px-8">
        <h2 className="text-3xl font-semibold">Planning your project</h2>
        <div className="mt-5">
          {[
            [
              "Can we improve software we already use?",
              "Yes. Start with the part that causes the most difficulty. We can compare a focused repair, integration or gradual replacement with a rebuild.",
            ],
            [
              "What does a starting price cover?",
              "A starting price is a guide for an initial scope. We agree on features, integrations, migration, delivery stages and ongoing costs before you commit. Services marked for assessment need a review first.",
            ],
            [
              "What should we bring to the first conversation?",
              "Describe who uses the system, one typical task and what a better result would look like. An anonymised example is enough. Keep credentials and private customer records out of the form.",
            ],
          ].map(([q, a]) => (
            <details className="border-b border-slate-200 py-5" key={q}>
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 max-w-3xl leading-7 text-slate-700">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <h2 className="text-3xl font-semibold">
          See the work behind the services
        </h2>
        <div className="my-8 grid gap-5 md:grid-cols-3">
          {projects.slice(0, 3).map((p) => (
            <Link
              key={p.slug}
              className="rounded-2xl border p-6 hover:border-purple-500"
              href={"/projects/" + p.slug}
            >
              <ProjectMedia slug={p.slug} title={p.name} />
              <span className="text-sm text-purple-800">
                {p.industry}{" "}
                <span className="inline-block normal-case tracking-normal font-medium">
                  ({p.country})
                </span>
              </span>
              <h3 className="my-3 text-xl font-semibold">{p.name} ↗</h3>
              <p className="leading-7">{p.headline}</p>
            </Link>
          ))}
        </div>
        <h2 className="mt-14 text-2xl font-semibold">
          Have a process you’d like us to look at?
        </h2>
        <p className="my-5">
          Tell us what happens today and what should change. You can also
          request a meeting at our Ibadan office.
        </p>
        <EngineeringCTA />
        <Link
          className="mt-5 inline-block font-semibold text-purple-800"
          href="/contact#appointments"
        >
          Request an office meeting →
        </Link>
      </section>
    </main>
  );
}
