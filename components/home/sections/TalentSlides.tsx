// components/home/sections/TalentSlides.tsx
// Show only published CRT profiles.
import Link from "next/link";
import {people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";

export default function TalentSlides(){
  return <div className="grid min-w-0 gap-5 lg:grid-cols-2">
    {people.slice(0,3).map(p=><article key={p.id} className="flex flex-col rounded-2xl border border-purple-400/40 bg-white/5 p-6">
      <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap">
        <Portrait person={p} size={96}/>
        <div><h3 className="text-xl font-semibold">{p.name}</h3><p className="mt-1 text-purple-100">{p.role}</p></div>
      </div>
      {(p.status||p.modes.length>0)&&<div className="mt-4 flex flex-wrap items-center gap-3"><Availability status={p.status}/><span className="text-sm text-purple-100">{p.modes.join(" · ")}</span></div>}
      <p className="mt-5 font-semibold">{p.project}</p>
      <p className="my-2 text-sm text-purple-200">{p.skills}</p>
      <p className="flex-1 leading-6 text-purple-50">{p.work}</p>
      <Link className="mt-5 inline-block font-semibold underline underline-offset-4" href={"/talent/"+p.id}>View full profile →</Link>
    </article>)}
  </div>;
}
