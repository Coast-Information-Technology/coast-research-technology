"use client";
import {useEffect,useState} from "react";
import {people} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";

const featured=[people[0],people[1],people[6]];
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
        <div className="flex items-center gap-4"><Portrait person={p} size={72}/><div><h3 className="text-xl font-semibold">{p.name}</h3><p className="mb-1 text-purple-100">{p.role} · {p.modes.join(" / ")}</p><Availability status={p.status}/></div></div>
        <p className="mt-5 font-semibold">{p.project}</p><p className="my-2 text-sm text-purple-200">{p.skills}</p>
        <p className="leading-6 text-purple-50">{p.work}</p>
      </div>)}
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 px-6 pb-4 text-sm text-purple-100">
      <span>{index+1} / 3</span>
      <div className="flex items-center gap-4"><button className="py-3 underline" onClick={()=>setPaused(!paused)}>{paused?"Play":"Pause"}</button>
      <button className="py-3" onClick={()=>{setPaused(true);setIndex((index+1)%3)}}>Next →</button></div>
    </div>
  </div>;
}
