"use client";
import {useState} from "react";
import Link from "next/link";
import {people} from "@/lib/talent";
import {Portrait, Availability} from "@/components/TalentPortrait";

const control="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal";
export default function Directory(){
  const [field,setField]=useState("");
  const [status,setStatus]=useState("");
  const [query,setQuery]=useState("");
  const [mode,setMode]=useState("");
  const visible=people.filter(p=>(!mode||p.modes.includes(mode))&&(!field||field===p.field)&&(!status||status===p.status)&&
    [p.name,p.role,p.skills,p.field,p.project,p.work,p.problem,...(p.specialisations||[]),...Object.values(p.skillGroups||{}).flat()].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <div className="grid gap-4 rounded-2xl bg-purple-100 p-5 text-sm font-semibold sm:grid-cols-2 lg:grid-cols-4">
      <label>Search<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Name, skill or project" className={control}/></label>
      <label>Specialisation<select className={control} value={field} onChange={e=>setField(e.target.value)}><option value="">All fields</option>{people.map(p=><option key={p.id}>{p.field}</option>)}</select></label>
      <label>Work arrangement<select className={control} value={mode} onChange={e=>setMode(e.target.value)}><option value="">All arrangements</option>{["Remote","Hybrid","On-site"].map(m=><option key={m}>{m}</option>)}</select></label>
      <label>Availability<select className={control} value={status} onChange={e=>setStatus(e.target.value)}><option value="">All availability</option>{Array.from(new Set(people.map(p=>p.status).filter(Boolean))).map(s=><option key={s}>{s}</option>)}</select></label>
    </div>
    <div className="my-6 flex flex-wrap items-center gap-5 text-sm"><span role="status">{visible.length} of {people.length} profiles</span>
      <button className="underline" onClick={()=>{setMode("");setQuery("");setField("");setStatus("")}}>Clear filters</button>
      <Link className="ml-auto font-bold text-purple-800" href="/contact?inquiry=talent#start-conversation">Request talent →</Link>
    </div>
    {!visible.length&&<p>No matches. Try another skill or clear your filters.</p>}
    <div className="grid gap-5 md:grid-cols-2">
      {visible.map(p=><article key={p.id} id={p.id} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6">
        <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap"><Portrait person={p}/><div><h2 className="text-xl font-bold">{p.name}</h2><p className="mb-2 text-slate-700">{p.role}</p><Availability status={p.status}/></div></div>
        <p className="mt-5 text-sm font-semibold text-purple-800">{p.skills}</p>{p.modes.length>0&&<p className="mt-2 text-sm text-slate-700">{p.modes.join(" · ")}</p>}
        <p className="my-4"><strong>Featured project</strong> · {p.project}</p>
        {p.projectUrl&&<p className="mb-4 text-sm leading-6 text-slate-700">{p.work}</p>}
        <Link className="block border-t pt-4 font-semibold text-purple-800 hover:underline" href={"/talent/"+p.id}>View full profile →</Link>
      </article>)}
    </div>
  </>;
}
