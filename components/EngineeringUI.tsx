import HomeServiceGrid from "./home/HomeServiceGrid";
import Link from "next/link";
import {Globe,AppWindow,Smartphone,Phone,LayoutDashboard,Building2,Plug,Workflow,BrainCircuit,Wrench,Database,Cloud,ArrowUpRight} from "lucide-react";
import {services,servicePath,projectEnquiry} from "@/lib/engineering";

const icons=[Globe,AppWindow,Smartphone,Phone,LayoutDashboard,Building2,Plug,Workflow,BrainCircuit,Wrench,Database,Cloud];
export function ServiceIcon({slug}:{slug:string}){
  const Icon=icons[services.findIndex(s=>s.slug===slug)]||AppWindow;
  return <Icon aria-hidden="true" size={21} className="shrink-0 text-purple-700"/>;
}
export function ServiceCards({compact=false}:{compact?:boolean}){
  const Heading=compact?"h4":"h3";
  const ordered=compact
    ? [...services.filter(s=>s.slug!=="software-maintenance"), ...services.filter(s=>s.slug==="software-maintenance")]
    : services;
  const cards=ordered.map(s=><Link key={s.slug} href={servicePath(s.slug)} className={"group rounded-2xl border border-slate-200 bg-white transition hover:border-purple-400 hover:shadow-md "+(compact?"p-5":"p-6")}>
      <div className="flex items-center justify-between"><span className={"rounded-xl bg-purple-50 "+(compact?"p-2":"p-3")}><ServiceIcon slug={s.slug}/></span><ArrowUpRight aria-hidden="true" className="text-slate-400 group-hover:text-purple-800"/></div>
      <Heading className={"text-lg font-semibold text-slate-950 "+(compact?"mt-3":"mt-5")}>{s.title}</Heading>
      <p className="mt-2 text-sm leading-6 text-slate-700">{compact?s.short:s.description}</p>
    </Link>);
  if(compact) return <HomeServiceGrid total={ordered.length}>{cards}</HomeServiceGrid>;
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">{cards}</div>;
}
export function EngineeringCTA({href=projectEnquiry}:{href?:string}){
  return <div className="flex flex-wrap items-center gap-5">
    <Link className="rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-600" href={href}>Discuss a Project →</Link>
    <Link className="font-semibold underline underline-offset-4" href="/projects">View all projects</Link>
  </div>;
}
