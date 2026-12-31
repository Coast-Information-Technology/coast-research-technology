"use client";
import {useEffect,useRef,useState} from "react";

export type Film={src:string;poster:string;label:string;ratio?:string};

export default function MediaFilm({film}:{film:Film}){
  const ref=useRef<HTMLVideoElement>(null);
  
  const [failed,setFailed]=useState(false);
  const userPaused=useRef(false);
  useEffect(()=>{
    const video=ref.current;
    if(!video)return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const saveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
    let visible=false;
    function paused(){ if(visible && !document.hidden && !motion.matches && !video!.ended) userPaused.current=true; }
    function resumed(){userPaused.current=false;}
    video.addEventListener("pause",paused);
    video.addEventListener("play",resumed);
    function update(){
      if(!visible||document.hidden||motion.matches||saveData||userPaused.current)video!.pause();
      else void video!.play().catch(()=>{});
    }
    const observer=new IntersectionObserver(([entry])=>{
      visible=entry.intersectionRatio>=0.35;
      update();
    },{threshold:[0,.35]});
    observer.observe(video);
    document.addEventListener("visibilitychange",update);
    motion.addEventListener("change",update);
    return ()=>{
      observer.disconnect();
      video.removeEventListener("pause",paused);
      video.removeEventListener("play",resumed);
      document.removeEventListener("visibilitychange",update);
      motion.removeEventListener("change",update);
    };
  },[]);
  return <div className="relative my-5 overflow-hidden rounded-2xl bg-slate-950">
    <video ref={ref} className="block h-auto w-full object-contain" controls muted loop playsInline preload="none"
      style={{aspectRatio:"auto "+(film.ratio || "16 / 9")}}
      src={film.src} poster={film.poster} aria-label={film.label} onError={()=>setFailed(true)}/>
    {failed && <p className="px-4 py-3 text-sm text-white">Video unavailable. <a className="underline" href={film.poster}>View the still image</a></p>}
  </div>
}
