import Link from "next/link";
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
          <p className="text-xs font-bold uppercase tracking-[.22em] text-purple-200">Based in Ibadan, Nigeria · Available worldwide</p>
          <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">Software built around how your business works.</h1>
          <p className="my-7 max-w-xl text-lg leading-8 text-purple-100">We’ve built applications for organisations in Nigeria and the United Kingdom. Tell us what slows your team down or what your customers need to do. We’ll help you decide what to build, what to connect and what to improve.</p>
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
        <h2 className="text-3xl font-semibold">How we work with you</h2>
        <ol className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {[["Understand the work","We follow a real task from start to finish with your team and identify the people, decisions and records involved."],["Agree on the scope","We document requirements, permissions, costs, milestones and what a successful delivery looks like."],["Build and review","We design the data and screens together, develop in stages and test routine work as well as exceptions."],["Launch and support","We plan deployment, handover and training with you, then agree on ongoing support and improvements."]].map(([title,line],i)=><li key={title}><span className="text-sm font-bold text-purple-700">0{i+1}</span><h3 className="my-3 text-xl font-semibold">{title}</h3><p className="leading-7 text-slate-700">{line}</p></li>)}
        </ol>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <h2 className="text-3xl font-semibold">See the work behind the services</h2>
      <div className="my-8 grid gap-5 md:grid-cols-3">{projects.slice(0,3).map(p=><Link key={p.slug} className="rounded-2xl border p-6 hover:border-purple-500" href={"/projects/"+p.slug}><span className="text-sm text-purple-800">{p.industry} <span className="inline-block normal-case tracking-normal font-medium">({p.country})</span></span><h3 className="my-3 text-xl font-semibold">{p.name} ↗</h3><p className="leading-7">{p.headline}</p></Link>)}</div>
      <h2 className="mt-14 text-2xl font-semibold">Have a process you’d like us to look at?</h2>
      <p className="my-5">A short description is enough to start. Leave private customer data and access credentials out of your enquiry.</p>
      <EngineeringCTA/>
    </section>
  </main>;
}
