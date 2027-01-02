import Link from "next/link";
import {people,directoryLink,profilesPerPage} from "@/lib/talent";
import {portfolioFor,portfolioLink} from "@/lib/projects-data";
import {Portrait,Availability} from "@/components/TalentPortrait";
import ProjectMedia from "@/components/projects/ProjectMedia";

export default function Directory({requested}:{requested:number}){
  const pages=Math.ceil(people.length/profilesPerPage);
  const page=Number.isSafeInteger(requested)?Math.min(pages,Math.max(1,requested)):1;
  const start=(page-1)*profilesPerPage;
  const end=Math.min(start+profilesPerPage,people.length);
  const control="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-purple-200 bg-white px-3 font-semibold text-purple-900 hover:bg-purple-50";

  return <div className="grid gap-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="text-2xl font-bold">Talent profiles</h2>
      <span className="text-sm text-slate-600">Showing {start+1}–{end} of {people.length}</span>
    </div>
    {people.slice(start,end).map(p=>{
      const works=portfolioFor(p.id);
      const featured=works.find(x=>x.slug===(p.featured||p.projectSlug))||works[0];
      const skills=Array.from(new Set([...p.skills.split(" · "),...Object.values(p.skillGroups||{}).flat()]));
      const tags=(items:string[])=><ul className="mt-2 flex flex-wrap gap-2">{items.map(s=><li className="rounded-lg bg-purple-50 px-2.5 py-1 text-sm text-purple-900" key={s}>{s}</li>)}</ul>;
      return <article key={p.id} id={p.id} className="grid scroll-mt-28 gap-7 rounded-2xl border border-slate-200 bg-white p-5 text-slate-950 sm:p-8 md:grid-cols-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-4"><Portrait person={p} size={98}/>
            <div className="min-w-0 flex-1 basis-48"><h2 className="text-2xl font-bold tracking-tight">{p.name}</h2><p className="mt-1 text-slate-700">{p.role}</p></div>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm"><Availability status={p.status}/>{p.modes.join(" · ")}</div>
          {p.crtStatus&&<p className="mt-3 text-sm font-medium text-purple-800">CRT training status · {p.crtStatus}</p>}
          <h3 className="mt-6 font-semibold">Specialisations</h3>
          <p className="mt-1 leading-7 text-slate-700">{p.specialisations?.join(" · ")||p.field}</p>
          <h3 className="mt-5 font-semibold">{p.skillsTitle||"Creative and technical skills"}</h3>
          {tags(skills.slice(0,8))}
          {skills.length>8&&<details className="mt-3"><summary className="cursor-pointer text-sm font-semibold text-purple-800">All other skills ({skills.length-8})</summary>{tags(skills.slice(8))}</details>}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link className="rounded-lg bg-purple-800 px-4 py-3 font-semibold text-white" href={"/talent/"+p.id}>View full profile<span className="sr-only"> of {p.name}</span> →</Link>
            {!!works.length&&<Link className="font-semibold text-purple-800 hover:underline" href={"/talent/"+p.id+"#project-portfolio"}>{works.length===1?"View 1 project":"View all "+works.length+" projects"}<span className="sr-only"> by {p.name}</span> ↓</Link>}
          </div>
        </div>
        {featured&&<div className="min-w-0 border-t border-slate-200 pt-6 md:border-l md:border-t-0 md:pl-7 md:pt-0">
          <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Featured project{featured.inProgress&&" · In development"}</p>
          <h3 className="mt-2 text-2xl font-bold">{featured.name}</h3>
          <Link href={portfolioLink(featured)} className="mt-4 block" aria-label={"Explore "+featured.name}><ProjectMedia slug={featured.portfolio?featured.slug+"-architecture":featured.slug} title={featured.name}/></Link>
          <p className="font-semibold">{featured.headline}</p>
          <p className="my-3 leading-7 text-slate-700">{featured.summary}</p>
          {featured.credit&&<p className="mb-3 text-sm font-semibold text-slate-700">{featured.credit}</p>}
          <Link href={portfolioLink(featured)} className="font-semibold text-purple-800 hover:underline">Explore {featured.name} →</Link>
        </div>}
      </article>
    })}
    {pages>1&&<nav aria-label="Talent pages" className="flex flex-wrap items-center justify-center gap-2">
      {page>1&&<Link href={directoryLink(page-1)} rel="prev" className={control}>← Previous</Link>}
      {Array.from({length:pages},(_,i)=>i+1).map(n=>n===page
        ? <span key={n} aria-current="page" className="inline-flex h-11 min-w-11 items-center justify-center rounded-xl bg-purple-900 font-bold text-white">{n}</span>
        : <Link key={n} aria-label={"Page "+n} className={control} href={directoryLink(n)}>{n}</Link>)}
      {page<pages&&<Link href={directoryLink(page+1)} rel="next" className={control}>Next →</Link>}
    </nav>}
  </div>
}
