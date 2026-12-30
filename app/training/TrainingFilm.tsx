"use client";
import {useEffect,useRef,useState} from "react";

type Scene="hero"|"lesson"|"room";
type Film={src:string;poster:string;label:string};
// Add approved silent clips with stills here. Hero montage 8–12s, lesson and room 5–8s.
const films:Partial<Record<Scene,Film>>={};

export default function TrainingFilm({scene}:{scene:Scene}){
  const film=films[scene];
  return film?<Player film={film}/>:null;
}

function Player({film}:{film:Film}){
  const ref=useRef<HTMLVideoElement>(null);
  const [playing,setPlaying]=useState(false);
  const [failed,setFailed]=useState(false);
  const userPaused=useRef(false);
  useEffect(()=>{
    const video=ref.current;
    if(!video)return;
    const motion=matchMedia("(prefers-reduced-motion: reduce)");
    const saveData=(navigator as Navigator & {connection?:{saveData?:boolean}}).connection?.saveData;
    let visible=false;
    function update(){
      if(!visible||document.hidden||motion.matches||saveData||userPaused.current)video!.pause();
      else void video!.play().catch(()=>setPlaying(false));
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
      document.removeEventListener("visibilitychange",update);
      motion.removeEventListener("change",update);
    };
  },[]);
  return <div className="relative my-8 overflow-hidden rounded-2xl bg-slate-950">
    <video ref={ref} className="aspect-video w-full object-cover" muted loop playsInline preload="none"
      src={film.src} poster={film.poster} aria-label={film.label} onError={()=>setFailed(true)}
      onPlaying={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
    {!failed&&<button type="button" className="absolute bottom-4 left-4 rounded-full bg-black/80 px-4 py-2 text-sm text-white"
      onClick={()=>{
        const video=ref.current;
        if(!video)return;
        userPaused.current=!video.paused;
        if(video.paused)void video.play().catch(()=>setPlaying(false));
        else video.pause();
      }}>{playing?"Pause":"Play"} video</button>}
  </div>
}
