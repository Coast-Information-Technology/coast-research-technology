"use client";
import {useEffect,useState,type ReactNode} from "react";

const choices=[
  ["programmes","Professional Programmes","7 months"],
  ["accelerators","Accelerator Programmes","3 months"],
  ["it-siwes","IT/SIWES","Industrial training"]
];

export default function ProgrammeTabs({children}:{children:ReactNode[]}){
  const [current,setCurrent]=useState(0);
  useEffect(()=>{
    function readHash(){
      const index=choices.findIndex(([id])=>"#"+id===location.hash);
      if(index>=0) setCurrent(index);
      else if(!location.hash) setCurrent(0);
    }
    function follow(e:MouseEvent){
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
      const link=e.target instanceof Element ? e.target.closest("a") : null;
      if(!link||link.origin!==location.origin||link.pathname!==location.pathname)return;
      const index=choices.findIndex(([id])=>"#"+id===link.hash);
      if(index>=0)setCurrent(index);
    }
    readHash();
    window.addEventListener("hashchange",readHash);
    window.addEventListener("popstate",readHash);
    document.addEventListener("click",follow,true);
    return ()=>{
      window.removeEventListener("hashchange",readHash);
      window.removeEventListener("popstate",readHash);
      document.removeEventListener("click",follow,true);
    };
  },[]);
  function activate(i:number){
    setCurrent(i);
    history.replaceState(history.state,"","#"+choices[i][0]);
  }
  return <>
    <div role="tablist" aria-label="Training pathways" className="mb-8 grid grid-cols-3 gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 sm:gap-2">
      {choices.map(([id,title,note],i)=><button type="button" id={"tab-"+id} key={id}
        role="tab" aria-selected={current===i} aria-controls={"panel-"+id} tabIndex={current===i?0:-1}
        onClick={()=>activate(i)}
        onKeyDown={e=>{
          const next=({ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2} as Record<string,number>)[e.key];
          if(typeof next!=="number")return;
          e.preventDefault();
          activate(next);
          document.getElementById("tab-"+choices[next][0])?.focus();
        }}
        className={"min-w-0 rounded-xl px-1 py-4 text-xs font-semibold [overflow-wrap:anywhere] focus-visible:outline-offset-2 sm:px-3 sm:text-base "+(current===i?"bg-purple-800 text-white":"text-slate-700 hover:bg-purple-50")}>
        {title}<span className="mt-1 block text-xs font-normal opacity-90 sm:text-sm">{note}</span>
      </button>)}
    </div>
    {choices.map(([id],i)=><div key={id} role="tabpanel" id={"panel-"+id} aria-labelledby={"tab-"+id} hidden={current!==i} tabIndex={0}>{children[i]}</div>)}
  </>;
}
