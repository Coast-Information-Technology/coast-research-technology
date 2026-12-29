"use client";

import {ArrowUp} from "lucide-react";
import {useEffect,useRef,useState} from "react";

export default function BackToTop(){
  const [visible,setVisible]=useState(false);
  const ring=useRef<SVGCircleElement>(null);
  useEffect(()=>{
    let frame=0;
    function update(){
      frame=0;
      const height=document.documentElement.scrollHeight-window.innerHeight;
      setVisible(height>0 && window.scrollY>=Math.min(window.innerHeight*.85,height-1) && window.scrollY>0);
      if(ring.current) ring.current.style.strokeDashoffset=String(100*(1-Math.min(1,Math.max(0,window.scrollY/Math.max(1,height)))));
    }
    function schedule(){if(!frame) frame=requestAnimationFrame(update)}
    const observer=new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule);
    update();
    return ()=>{
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
    };
  },[]);
  return <button type="button" className="crt-top" style={{display:visible?"grid":"none"}} aria-label="Back to top" title="Back to top" onClick={()=>{
    document.querySelector<HTMLElement>("header a,nav a")?.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
  }}>
    <svg aria-hidden="true" className="absolute inset-0" viewBox="0 0 48 48" fill="none" strokeWidth="3">
      <circle className="crt-track" cx="24" cy="24" r="21"/>
      <circle ref={ring} cx="24" cy="24" r="21" transform="rotate(-90 24 24)" pathLength="100" strokeDasharray="100" strokeLinecap="round" stroke="#F5B942"/>
    </svg>
    <ArrowUp size={22} aria-hidden="true"/>
  </button>
}
