// components/home/sections/TalentSlides.tsx
// Rotate published profiles and keep the active profile link in sync.
"use client";

import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {findPerson} from "@/lib/talent";
import {Portrait,Availability} from "@/components/TalentPortrait";

const people=["agboola-afeez","bashorun-bimbola-rasheed","omojuwa-emmanuel-oluwagbenga"]
  .flatMap(id=>findPerson(id) ?? []);
const count=people.length;
const button="min-h-11 rounded-lg px-3 text-sm font-semibold hover:bg-white/10 focus-visible:outline focus-visible:outline-2";

export default function TalentSlides(){
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [hover,setHover]=useState(false);
  const [visible,setVisible]=useState(false);
  const panel=useRef<HTMLDivElement>(null);
  const touch=useRef<{x:number;y:number}|null>(null);

  useEffect(()=>{
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion=()=>setPlaying(!motion.matches);
    syncMotion();
    motion.addEventListener("change",syncMotion);
    let inView=false;
    const sync=()=>setVisible(inView&&!document.hidden);
    const observer=new IntersectionObserver(([entry])=>{
      inView=entry.isIntersecting;
      sync();
    });
    if(panel.current)observer.observe(panel.current);
    document.addEventListener("visibilitychange",sync);
    return ()=>{
      observer.disconnect();
      document.removeEventListener("visibilitychange",sync);
      motion.removeEventListener("change",syncMotion);
    };
  },[]);

  const rotating=playing&&visible&&!hover&&count>1;
  useEffect(()=>{
    if(!rotating)return;
    const timer=window.setInterval(()=>setIndex(i=>(i+1)%count),8000);
    return ()=>window.clearInterval(timer);
  },[rotating]);

  function move(step:number){
    setPlaying(false);
    setIndex(i=>(i+step+count)%count);
  }

  if(!count)return null;
  if(!count) return null;
  return <div ref={panel} role="region" aria-roledescription="carousel" aria-label="Featured talent"
    className="min-w-0 overflow-hidden rounded-2xl border border-purple-400/40 bg-white/5"
    onMouseEnter={()=>setHover(true)} onMouseLeave={()=>setHover(false)}
    onFocus={event=>{if(event.target.matches(":focus-visible")&&!event.currentTarget.contains(event.relatedTarget))setPlaying(false);}}
    onKeyDown={event=>{
      if(event.key==="ArrowRight"||event.key==="ArrowLeft"){
        event.preventDefault();
        move(event.key==="ArrowRight"?1:-1);
      }
    }}>
    <div className="touch-pan-y" onTouchStart={event=>{
      const t=event.touches[0];
      touch.current=event.touches.length===1?{x:t.clientX,y:t.clientY}:null;
    }} onTouchCancel={()=>{touch.current=null;}} onTouchEnd={event=>{
      const start=touch.current;
      touch.current=null;
      if(!start||count<2)return;
      const end=event.changedTouches[0],dx=end.clientX-start.x;
      if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(end.clientY-start.y)*1.4)move(dx<0?1:-1);
    }}>
      <div className="flex transition-transform duration-500 ease-out motion-reduce:transition-none" style={{transform:"translateX(-"+index*100+"%)"}}>
        {people.map((p,i)=><article key={p.id} aria-hidden={i!==index} aria-roledescription="slide" aria-label={(i+1)+" of "+count} className="flex w-full min-w-0 shrink-0 flex-col p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-4 sm:flex-nowrap">
        <Portrait person={p} size={96}/>
        <div><h3 className="text-xl font-semibold">{p.name}</h3><p className="mt-1 text-purple-100">{p.role}</p></div>
      </div>
      {(p.status||p.modes.length>0)&&<div className="mt-4 flex flex-wrap items-center gap-3"><Availability status={p.status}/><span className="text-sm text-purple-100">{p.modes.join(" · ")}</span></div>}
      {p.crtStatus&&<p className="mt-3 text-sm text-purple-100">CRT training status · {p.crtStatus}</p>}
      <p className="mt-5 font-semibold">{p.homepage?.project ?? p.project}</p>
      <p className="my-2 text-sm text-purple-200">{p.skills}</p>
      <p className="flex-1 leading-6 text-purple-50">{p.homepage?.work ?? p.work}</p>
        </article>)}
      </div>
    </div>
    <div className="px-5 pb-5 sm:px-7">
      <Link className="inline-flex min-h-11 items-center rounded-lg bg-white px-5 py-3 font-semibold text-purple-950 hover:bg-purple-50" onFocus={()=>setPlaying(false)} href={"/talent/"+people[index].id}>View full profile →</Link>
      {count>1&&<div className="mt-5 flex flex-wrap items-center justify-between gap-1 border-t border-purple-300/30 pt-3">
        <span aria-live={rotating?"off":"polite"} aria-atomic="true" className="text-sm text-purple-100"><span className="sr-only">{people[index].name}, </span>{index+1} / {count}</span>
        <div className="flex flex-wrap items-center">
          <button type="button" className={button} onClick={()=>move(-1)}>← Previous</button>
          <button type="button" className={button} onClick={()=>{setHover(false);setPlaying(!playing);}}>{playing?"Pause":"Play"}</button>
          <button type="button" className={button} onClick={()=>move(1)}>Next →</button>
        </div>
      </div>}
    </div>
  </div>;
}
