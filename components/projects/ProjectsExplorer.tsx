"use client";

import {services,projectServices} from "@/lib/engineering";
import Link from "next/link";
import Image from "next/image";
import AsanchaHomepagePreview from "./AsanchaHomepagePreview";
import TechEduHomepagePreview from "./TechEduHomepagePreview";
import NoornestHomepagePreview from "./NoornestHomepagePreview";
import { useMemo, useState } from "react";
import { listedProjects as projects, type ProjectCategory } from "@/lib/projects-data";

type Category = "all" | ProjectCategory | "student" | "research";
const categoryOptions: { value: Category; label: string }[] = [
  {value:"all",label:"All projects"}, {value:"client",label:"Client projects"},
  {value:"coast",label:"CRT & Coast systems"}, {value:"student",label:"Student projects"},
  {value:"research",label:"Research & exploration"}
];

export default function ProjectsExplorer({ initialCategory = "all" }: { initialCategory?: string }) {
  const safeCategory: Category = categoryOptions.some(c=>c.value===initialCategory) ? initialCategory as Category : "all";
  const [category, setCategory] = useState<Category>(safeCategory);
  const [country, setCountry] = useState("all");
  const [industry, setIndustry] = useState("all");
  const [service,setService] = useState("all");
  const [kind, setKind] = useState("all");
  const [query, setQuery] = useState("");
  const countries = Array.from(new Set(projects.map(p=>p.country))).sort();
  const industries = Array.from(new Set(projects.map(p=>p.industry))).sort();
  const kinds = Array.from(new Set(projects.map(p=>p.solutionType))).sort();
  const visible = useMemo(() => projects.filter(p =>
    (category === "all" || p.relationship === category) &&
    (country === "all" || p.country === country) &&
    (industry === "all" || p.industry === industry) &&
    (service === "all" || projectServices(p.slug).some(s=>s.slug===service)) &&
    (kind === "all" || p.solutionType === kind) &&
    (p.name + " " + p.summary + " " + p.headline + " " + p.industry + " " + p.country).toLowerCase().includes(query.trim().toLowerCase())
  ), [category, country, industry, kind, service, query]);

  return (
    <section id="crt-coast-systems" aria-labelledby="projects-explorer-title" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h2 id="projects-explorer-title" className="text-2xl font-bold text-slate-950">Explore our work</h2><p className="mt-2 max-w-3xl text-slate-700">Choose a category or search by the kind of problem a project helps solve.</p></div>
        <span aria-live="polite" className="text-sm font-semibold text-slate-700">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Project categories">
        {categoryOptions.map(option => <button type="button" key={option.value} onClick={()=>setCategory(option.value)} aria-pressed={category===option.value} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700 ${category===option.value?"border-purple-800 bg-purple-800 text-white":"border-slate-300 bg-white text-slate-800 hover:border-purple-600 hover:bg-purple-50"}`}>{option.label}</button>)}
      </div>
      <div className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-5 md:grid-cols-2 xl:grid-cols-5">
        <label className="block text-sm font-semibold text-slate-800">Search projects
          <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. lending, learning, AI" className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700" />
        </label>
        <label className="block text-sm font-semibold text-slate-800">Industry
          <select value={industry} onChange={e=>setIndustry(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">
            <option value="all">All industries</option>
            {industries.map(x=><option key={x} value={x}>{x}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-800">Country
          <select value={country} onChange={e=>setCountry(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">
            <option value="all">All countries</option>
            {countries.map(x=><option key={x} value={x}>{x}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-800">Engineering service
          <select className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950" value={service} onChange={e=>setService(e.target.value)}>
            <option value="all">All services</option>{services.map(s=><option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold text-slate-800">Solution type
          <select value={kind} onChange={e=>setKind(e.target.value)} className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700">
            <option value="all">All types of solutions</option>
            {kinds.map(x=><option key={x} value={x}>{x}</option>)}
          </select>
        </label>
      </div>
      {category === "research" ? (
        <div className="mt-7 rounded-xl border border-purple-200 bg-purple-50 p-7">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-900">Proposed research · Not a completed study</p>
          <h3 className="mt-3 text-xl font-bold text-slate-950">CRT Systems Reliability Lab</h3>
          <p className="mt-3 max-w-3xl leading-7 text-slate-700">An investigation concept exploring how software detects uncertain transaction outcomes and recovers safely after network timeouts—using simulated transactions and synthetic data. Results will be shared only after experiments have been performed and documented.</p>
        </div>
      ) : category === "student" ? (
        <div className="mt-7 rounded-xl border border-slate-200 bg-white p-8"><h3 className="text-lg font-semibold">Student project evidence is being prepared</h3><p className="mt-3 text-slate-700">We will publish selected student implementations when the work and publication permissions have been reviewed.</p><Link className="mt-5 inline-block font-semibold text-purple-800 hover:underline" href="/training">Explore CRT training →</Link></div>
      ) : visible.length === 0 ? (
        <div className="mt-7 rounded-xl border border-slate-200 p-8"><h3 className="font-semibold">No projects match these filters</h3><p className="mt-2 text-slate-700">Try a broader search or another industry.</p><button onClick={()=>{setCategory("all");setCountry("all");setIndustry("all");setService("all");setKind("all");setQuery("");}} className="mt-4 font-semibold text-purple-800 hover:underline">Clear filters</button></div>
      ) : (
        <div className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visible.map(project=>(
            <article key={project.slug} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-purple-400">
              {project.slug === "asancha" && (
                <AsanchaHomepagePreview className="mb-5 overflow-hidden rounded-lg border border-slate-200" />
              )}
              {project.slug === "techedu-solution" && (
                <TechEduHomepagePreview className="mb-5 overflow-hidden rounded-lg border border-slate-200" />
              )}
              {project.slug === "noornest-cleaning" && (
                <NoornestHomepagePreview className="mb-5 overflow-hidden rounded-lg border border-slate-200" />
              )}
              {project.slug === "sparkling-wave" && (
                <figure className="mb-5 overflow-hidden rounded-lg border border-slate-200">
                  <Image src="/media/projects/sparkling-wave-hero.webp" alt="Sparkling Wave public homepage and eligibility interface" width={1280} height={587} className="block h-auto w-full" sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px" />
                </figure>
              )}
              {project.slug === "hysync-global" && (
                <figure className="mb-5 overflow-hidden rounded-lg border border-slate-200">
                  <Image src="/media/projects/hysync-global-hero.webp" alt="Hysync Global public homepage and logistics hero" width={1280} height={582} className="block h-auto w-full" sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px" />
                </figure>
              )}
              {project.slug === "sharpcredit" && (
                <figure className="mb-5 overflow-hidden rounded-lg border border-slate-200">
                  <Image src="/media/projects/sharpcredit-ussd-cover.webp" alt="SharpCredit USSD lending project cover" width={1280} height={589} className="block h-auto w-full" sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px" />
                </figure>
              )}
              {project.slug === "conceptual-integrated-consulting" && (
                <figure className="mb-5 overflow-hidden rounded-lg border border-slate-200">
                  <Image src="/media/projects/cicl-hero.webp" alt="CICL public homepage and consulting hero" width={1280} height={588} className="block h-auto w-full" sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px" />
                </figure>
              )}
              {project.slug === "coastlink24" && (
                <figure className="mb-5 overflow-hidden rounded-lg border border-slate-200">
                  <Image src="/media/projects/coastlink24-hero.webp" alt="CoastLink24 public homepage and lending infrastructure hero" width={1280} height={592} className="block h-auto w-full" sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px" />
                </figure>
              )}
              {project.slug === "coast-infrastructure-systems" && (
                <figure className="mb-5 overflow-hidden rounded-lg border border-slate-200">
                  <Image src="/media/projects/coast-infrastructure-hero.webp" alt="Coast Infrastructure Systems public homepage hero" width={1280} height={591} className="block h-auto w-full" sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 380px" />
                </figure>
              )}
              <p className="text-xs font-bold uppercase tracking-wide text-purple-800">{project.relationship==="client"?"Client engineering project":"CRT & Coast ecosystem"} · {project.industry} <span className="inline-block normal-case tracking-normal font-medium">({project.country})</span></p>
              <h3 className="mt-4 text-xl font-bold text-slate-950">{project.name}</h3>
              <p className="mt-2 font-semibold text-slate-800">{project.headline}</p>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-700">{project.summary}</p>
              <span className="mt-4 text-xs font-semibold text-slate-600">{project.solutionType}</span>
              <Link className="mt-5 inline-block font-semibold text-purple-800 hover:underline" href={`/projects/${project.slug}`}>Explore project <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
