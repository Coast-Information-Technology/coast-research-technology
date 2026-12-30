"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";

const featured=people.filter(p=>["ibrahim-al-amin-akanji","analytics","web","ai"].includes(p.id));
export default function TalentSlides() {
  const [index,setIndex]=useState(0);
  const [paused,setPaused]=useState(false);
  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    if(motion.matches)setPaused(true);
  },[]);
  useEffect(()=>{
    if(paused)return;
    const timer=setInterval(()=>setIndex(i=>(i+1)%featured.length),8000);
    return ()=>clearInterval(timer);
  },[paused]);
  return <div className="min-w-0 overflow-hidden rounded-2xl border border-purple-400/40 bg-white/5" aria-label="Featured talent">
    <div className="flex transition-transform duration-700 motion-reduce:transition-none" style={{transform:"translateX(-"+index*100+"%)"}}>
      {featured.map((p,i)=><div key={p.id} aria-hidden={i!==index} className="w-full shrink-0 p-6 pb-2">
        <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap"><Portrait person={p} size={72}/><div><h3 className="text-xl font-semibold">{p.name}</h3><p className="mb-1 text-purple-100">{p.role}{p.modes.length>0&&" · "+p.modes.join(" / ")}</p><Availability status={p.status}/></div></div>
        <p className="mt-5 font-semibold">{p.project}</p><p className="my-2 text-sm text-purple-200">{p.skills}</p>
        <p className="leading-6 text-purple-50">{p.work}</p>
      </div>)}
    </div>
    <Link onFocus={()=>setPaused(true)} className="mx-6 inline-block py-3 font-semibold underline underline-offset-4" href={"/talent/"+featured[index].id}>View profile →</Link>
    <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-4 text-sm text-purple-100">
      <span>{index+1} / {featured.length}</span>
      <div className="flex items-center gap-4"><button className="py-3 underline" onClick={()=>setPaused(!paused)}>{paused?"Play":"Pause"}</button>
      <button className="py-3" onClick={()=>{setPaused(true);setIndex((index+1)%featured.length)}}>Next →</button></div>
    </div>
  </div>;
}
