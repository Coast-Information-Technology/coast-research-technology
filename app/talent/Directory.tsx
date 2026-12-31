// app/talent/Directory.tsx
// Render portfolio summaries from the published talent list.
import ProjectMedia from "@/components/projects/ProjectMedia";
import Link from "next/link";
import {people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";

export default function Directory(){
  return <div className="grid gap-6">
    {people.map(p=><article key={p.id} id={p.id} className="grid scroll-mt-28 gap-7 rounded-2xl border border-slate-200 bg-white p-6 md:grid-cols-2 md:p-9">
      <div>
        <Portrait person={p} size={128}/>
        <h2 className="mt-5 text-2xl font-bold">{p.name}</h2>
        <p className="my-2 text-lg text-slate-700">{p.role}</p>
        {(p.status||p.modes.length>0)&&<div className="mt-4 flex flex-wrap items-center gap-3"><Availability status={p.status}/><span className="text-sm text-slate-700">{p.modes.join(" · ")}</span></div>}
        <p className="mt-4 font-semibold text-purple-800">{p.specialisations?.length===1?p.skills:p.specialisations?.join(" · ")||p.skills}</p>
      </div>
      <div className="border-t border-slate-200 pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Featured project</p>
        <h3 className="mt-2 text-2xl font-semibold">{p.project}</h3>
        <Link className="mt-4 block max-w-xl" href={"/projects/"+p.projectSlug} aria-label={"Explore "+p.project}><ProjectMedia slug={p.projectSlug} title={p.project} /></Link>
        <p className="my-4 leading-7">{p.problem}</p>
        <p className="mb-6 leading-7 text-slate-700">{p.work}</p>
        <Link className="inline-block rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href={"/talent/"+p.id}>View full profile →</Link>
      </div>
    </article>)}
  </div>;
}
