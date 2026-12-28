import Link from "next/link";
import {Globe,AppWindow,Smartphone,LayoutDashboard,Building2,Plug,Workflow,BrainCircuit,Wrench,PenTool,Database,Cloud,ArrowUpRight} from "lucide-react";
import {services,servicePath,projectEnquiry} from "@/lib/engineering";

const icons=[Globe,AppWindow,Smartphone,LayoutDashboard,Building2,Plug,Workflow,BrainCircuit,Wrench,PenTool,Database,Cloud];
export function ServiceIcon({slug}:{slug:string}){
  const Icon=icons[services.findIndex(s=>s.slug===slug)]||AppWindow;
  return <Icon aria-hidden="true" size={21} className="shrink-0 text-purple-700"/>;
}
export function ServiceCards({compact=false}:{compact?:boolean}){
  const Heading=compact?"h4":"h3";
  return <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
    {services.map(s=><Link key={s.slug} href={servicePath(s.slug)} className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-purple-400 hover:shadow-md">
      <div className="flex items-center justify-between"><span className="rounded-xl bg-purple-50 p-3"><ServiceIcon slug={s.slug}/></span><ArrowUpRight aria-hidden="true" className="text-slate-400 group-hover:text-purple-800"/></div>
      <Heading className="mt-5 text-lg font-semibold text-slate-950">{s.title}</Heading>
      <p className="mt-2 text-sm leading-6 text-slate-700">{compact?s.short:s.description}</p>
    </Link>)}
  </div>;
}
export function EngineeringCTA({href=projectEnquiry}:{href?:string}){
  return <div className="flex flex-wrap items-center gap-5">
    <Link className="rounded-lg bg-purple-700 px-5 py-3 font-semibold text-white hover:bg-purple-600" href={href}>Discuss a Project →</Link>
    <Link className="font-semibold underline underline-offset-4" href="/projects">View all projects</Link>
  </div>;
}
