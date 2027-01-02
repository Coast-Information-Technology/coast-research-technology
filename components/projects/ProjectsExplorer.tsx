"use client";
import StudentProjectCard from "./StudentProjectCard";
import {findPerson} from "@/lib/talent";
import {portfolioCard,contributorIds} from "@/lib/projects-data";
import ProjectMedia from "@/components/projects/ProjectMedia";


import {services,projectServices} from "@/lib/engineering";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/lib/projects-data";

type Category = "all" | ProjectCategory | "student" | "research";
const categoryOptions: { value: Category; label: string }[] = [
  {value:"all",label:"All projects"}, {value:"client",label:"Client projects"},
  {value:"coast",label:"CRT & Coast systems"}, {value:"student",label:"Student projects"},
  {value:"research",label:"Research & exploration"}
];

const PAGE_SIZE=12;

export default function ProjectsExplorer({filters={}}:{filters?:Record<string,string|string[]|undefined>}) {
  const read=(key:string,fallback="all")=>{
    const value=filters[key];
    return typeof value==="string" ? value : fallback;
  };
  const initialCategory=read("category");
  const [requested,setRequested]=useState(Number(read("page","1")));
  const safeCategory: Category = categoryOptions.some(c=>c.value===initialCategory) ? initialCategory as Category : "all";
  const [category, setCategory] = useState<Category>(safeCategory);
  const [country, setCountry] = useState(read("country"));
  const [industry, setIndustry] = useState(read("industry"));
  const [service,setService] = useState(read("service"));
  const [kind, setKind] = useState(read("kind"));
  const [query, setQuery] = useState(read("q",""));
  const countries = Array.from(new Set(projects.flatMap(p=>p.country?[p.country]:[]))).sort();
  const industries = Array.from(new Set(projects.map(p=>p.industry))).sort();
  const kinds = Array.from(new Set(projects.flatMap(p=>p.portfolio?[p.solutionType,p.portfolio.solutionType]:[p.solutionType]))).sort();
  const visible = useMemo(() => (category==="student"?projects.map(portfolioCard):projects).filter(p =>
    (category === "all" || p.relationship === category || (category==="student" && p.portfolio)) &&
    (country === "all" || p.country === country) &&
    (industry === "all" || p.industry === industry) &&
    (service === "all" || (p.relationship==="student"&&!["stocktrace","boardflow"].includes(p.slug)&&service==="web-application-development") || projectServices(p.slug).some(s=>s.slug===service)) &&
    (kind === "all" || p.solutionType === kind) &&
    (contributorIds(p).map(id=>findPerson(id)?.name).join(" ")+" "+(p.technologies||[]).join(" ")+" "+p.name + " " + p.summary + " " + p.headline + " " + p.industry + " " + (p.country||"") + " " + p.solutionType + " " + p.features.map(f=>f.title).join(" ")).toLowerCase().includes(query.trim().toLowerCase())
  ), [category, country, industry, kind, service, query]);

  const pages=Math.ceil(visible.length/PAGE_SIZE);
  const page=Number.isSafeInteger(requested)&&requested>0&&requested<=pages?requested:1;
  const start=(page-1)*PAGE_SIZE;
  const cards=visible.slice(start,start+PAGE_SIZE);
  const filterParams=useMemo(()=>{
    const params=new URLSearchParams();
    for(const [key,value] of Object.entries({category,country,industry,service,kind})){
      if(value!=="all") params.set(key,value);
    }
    if(query) params.set("q",query);
    return params.toString();
  },[category,country,industry,service,kind,query]);
  const pageHref=(target:number)=>{
    const params=new URLSearchParams(filterParams);
    if(target>1) params.set("page",String(target));
    return "/projects"+(params.toString()?"?"+params.toString():"")+"#project-results";
  };
  useEffect(()=>{
    const url=new URL(window.location.href);
    const next=new URLSearchParams(filterParams);
    if(page>1) next.set("page",String(page));
    for(const key of ["category","country","industry","service","kind","q","page"]){
      const value=next.get(key);
      if(value===null) url.searchParams.delete(key);
      else url.searchParams.set(key,value);
    }
    if(url.href!==window.location.href) window.history.replaceState(null,"",url.href);
  },[filterParams,page]);
  const pagingStyle="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-200 px-3 text-sm font-semibold text-purple-800 hover:bg-purple-50";
  return (
    <section id="crt-coast-systems" aria-labelledby="projects-explorer-title" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-12 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h2 id="projects-explorer-title" className="text-2xl font-bold text-slate-950">Explore our work</h2><p className="mt-2 max-w-3xl text-slate-700">Choose a category or search by the kind of problem a project helps solve.</p></div>
        <span aria-live="polite" className="text-sm font-semibold text-slate-700">{visible.length} {visible.length === 1 ? "project" : "projects"}</span>
      </div>
      <div className="mt-7 flex flex-wrap gap-2" role="group" aria-label="Project categories">
        {categoryOptions.map(option => <button type="button" key={option.value} onClick={()=>{setRequested(1);setCategory(option.value)}} aria-pressed={category===option.value} className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700 ${category===option.value?"border-purple-800 bg-purple-800 text-white":"border-slate-300 bg-white text-slate-800 hover:border-purple-600 hover:bg-purple-50"}`}>{option.label}</button>)}
      </div>
      <div onChangeCapture={()=>setRequested(1)} className="mt-6 grid gap-4 rounded-xl bg-slate-50 p-5 md:grid-cols-2 xl:grid-cols-5">
        <label className="block text-sm font-semibold text-slate-800">Search projects
          <input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Project, contributor or technology" className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple-700" />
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
      ) : visible.length === 0 ? (
        <div className="mt-7 rounded-xl border border-slate-200 p-8"><h3 className="font-semibold">No projects match these filters</h3><p className="mt-2 text-slate-700">Try a broader search or another industry.</p><button onClick={()=>{setRequested(1);setCategory("all");setCountry("all");setIndustry("all");setService("all");setKind("all");setQuery("");}} className="mt-4 font-semibold text-purple-800 hover:underline">Clear filters</button></div>
      ) : (
        <div id="project-results" tabIndex={-1} className="mt-7 scroll-mt-28 focus:outline-none">
        {pages>1 && <p className="mb-5 text-sm font-medium text-slate-700" role="status">Showing {start+1}–{start+cards.length} of {visible.length} projects</p>}
        <div className={"grid gap-5 "+(cards.length>1?"md:grid-cols-2 lg:grid-cols-3":"max-w-3xl")}>
          {cards.map(project=>category==="student" || project.relationship==="student" ? <StudentProjectCard key={project.slug} project={project}/> : (
            <article key={project.slug} className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-purple-400">
                <ProjectMedia slug={project.slug} title={project.name} />
              <p className="text-xs font-bold uppercase tracking-wide text-purple-800">{project.relationship==="client"?"Client engineering project":"CRT & Coast ecosystem"} · {project.industry} {project.country&&<span className="inline-block normal-case tracking-normal font-medium">({project.country})</span>}</p>
              <h3 className="mt-4 text-xl font-bold text-slate-950">{project.name}</h3>
              <p className="mt-2 font-semibold text-slate-800">{project.headline}</p>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-700">{project.summary}</p>
              <span className="mt-4 text-xs font-semibold text-slate-600">{project.solutionType}</span>
              <Link className="mt-5 inline-block font-semibold text-purple-800 hover:underline" href={`/projects/${project.slug}`}>Explore project <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
        {pages>1 && <nav aria-label="Project pages" className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {page>1 && <a className={pagingStyle} rel="prev" href={pageHref(page-1)}>← Previous</a>}
          {Array.from({length:pages},(_,i)=>i+1).map(n=>{
            if(n!==1&&n!==pages&&Math.abs(page-n)>1) return Math.abs(page-n)===2?<span key={n} aria-hidden="true">…</span>:null;
            return n===page
              ? <span key={n} aria-current="page" className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg bg-purple-800 text-sm font-bold text-white">{n}</span>
              : <a key={n} className={pagingStyle} aria-label={"Page "+n} href={pageHref(n)}>{n}</a>
          })}
          {page<pages && <a className={pagingStyle} rel="next" href={pageHref(page+1)}>Next →</a>}
        </nav>}
        </div>
      )}
    </section>
  );
}
