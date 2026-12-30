// app/verification/Samples.tsx
// The public examples are fictional. Match whole demo payloads only.
"use client";
import {useRef,useState} from "react";
import {Expand,RotateCw,X,Eye} from "lucide-react";

const samples = {
  certificate:{title:"Professional diploma",name:"Amara Damilola Cole",ref:"CRT-DEMO-001",detail:"Software Development (Full Stack)",qr:"CRT TEST ONLY - NOT VALID\nCRT-DEMO-001\nAmara Damilola Cole\nSoftware Development (Full Stack)\n15 December 2026"},
  student:{title:"Student ID",name:"Amara Damilola Cole",ref:"CRT-ST-DEMO-001",detail:"Software Development (Full Stack)",qr:"CRT STUDENT PROFILE DEMO\nSAMPLE - NOT VALID\nAmara Damilola Cole\nCRT-ST-DEMO-001"},
  staff:{title:"Staff ID",name:"Teniola Adewale",ref:"CRT-STF-DEMO-001",detail:"Front Desk & Administrative Officer",qr:"CRT STAFF PROFILE DEMO\nSAMPLE - NOT VALID\nTeniola Adewale\nFront Desk & Administrative Officer\nCRT-STF-DEMO-001"}
};
export type Sample=keyof typeof samples;

export function sampleFor(raw:string){
  return (Object.keys(samples) as Sample[]).find(k=>samples[k].qr===raw.replace(/\r\n/g,"\n"));
}

export function Result({kind}:{kind:Sample}){
  const s=samples[kind];
  return <div className="rounded-xl border border-amber-300 bg-amber-50 p-5 text-left text-slate-950">
    <p className="text-xs font-bold uppercase tracking-widest text-amber-800">Sample / Not valid</p>
    <h3 className="mt-2 text-xl font-semibold">{s.title} · {s.ref}</h3>
    <p className="mt-3 font-semibold">{s.name}</p><p>{s.detail}</p>
    {kind==="certificate"&&<p>Issued 15 December 2026</p>}
    <p className="mt-3 text-sm">This demonstration does not confirm anyone’s identity, qualifications or relationship with CRT.</p>
  </div>
}

const control="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-purple-200 bg-white px-3 py-2 text-sm font-semibold text-purple-900 hover:bg-purple-50";

export default function Samples({certificate=false}:{certificate?:boolean}){
  const [kind,choose]=useState<Sample>(certificate?"certificate":"student");
  const [back,flip]=useState(false);
  const [highlight,mark]=useState(false);
  const [zoom,setZoom]=useState(false);
  const [open,set]=useState(false);
  const modal=useRef<HTMLDialogElement>(null);
  const s=samples[kind];
  const caption=s.title+(certificate?"":back?" · Back":" · Front");
  const ring="absolute rounded border-2 border-amber-500 shadow-[0_0_0_2px_white] pointer-events-none ";
  function picture(){
    return <span key={caption} className={certificate?"relative block":"relative block crt-turn"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" src={"/verification/"+kind+(certificate?"":back?"-back":"-front")+".webp"} width={certificate?2526:638} height={certificate?1786:1011} className="block h-auto w-full" alt={"Sample "+caption+" for "+s.name+", "+s.ref+". Not valid."}/>
      {highlight&&<>
        {(back||certificate)&&<span className={ring+(certificate?"left-[13.5%] top-[76%] h-[13%] w-[9.3%]":"left-[27%] top-[25%] h-[28%] w-[46%]")}/>}
        <span className={ring+(certificate?"left-[23%] top-[79%] h-[4%] w-[12%]":back?"left-[21%] top-[62%] h-[5%] w-[58%]":"left-[16%] top-[75%] h-[6%] w-[68%]")}/>
      </>}
    </span>
  }
  function controls(){
    return <div className="flex flex-wrap justify-center gap-2">
      {!certificate&&<button className={control} onClick={()=>flip(!back)}><RotateCw size={16}/>Flip to {back?"front":"back"}</button>}
      <button className={control} aria-pressed={highlight} onClick={()=>mark(!highlight)}><Eye size={16}/>{highlight?"Hide highlights":back||certificate?"Show QR and number":"Show ID number"}</button>
    </div>
  }
  return <div className="min-w-0 rounded-2xl crt-example bg-[#ede9f2] p-4 text-center sm:p-6">
    {!certificate&&<div className="mb-4 inline-flex rounded-xl bg-white p-1" role="group" aria-label="Sample ID type">
      {(["student","staff"] as const).map(k=><button key={k} aria-pressed={kind===k} onClick={()=>{choose(k);flip(false);mark(false)}} className={"rounded-lg px-4 py-2 text-sm font-semibold "+(kind===k?"bg-purple-900 text-white":"text-purple-900")}>{samples[k].title}</button>)}
    </div>}
    <button className={"relative mx-auto block w-full overflow-hidden shadow-md "+(certificate?"rounded-lg":"max-w-[224px] rounded-[5.6%_/_3.5%]")} aria-label={"Enlarge "+caption} aria-haspopup="dialog" onClick={()=>modal.current?.showModal()}>
      {picture()}<span className="absolute right-2 top-1/2 rounded-full bg-purple-950 p-2 text-white"><Expand size={16}/></span>
    </button>
    <p aria-live="polite" className="my-3 text-xs font-semibold text-purple-950">{caption} · Sample only</p>
    {controls()}
    <button className="my-3 font-semibold text-purple-900 underline underline-offset-4" aria-expanded={open} onClick={()=>set(!open)}>{open?"Close sample result":"View sample result"}</button>
    {open&&<Result kind={kind}/>}
    <dialog ref={modal} className="m-auto max-h-[94dvh] w-[95vw] max-w-6xl overflow-auto rounded-2xl crt-example bg-[#ede9f2] p-0 backdrop:bg-black/75" aria-label={"Enlarged sample "+caption} onClose={()=>setZoom(false)}>
      <div className="sticky left-0 top-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-white p-3">
        <button className={control} onClick={()=>setZoom(!zoom)}>{zoom?"Fit to screen":"Zoom in"}</button>
        <button className={control} onClick={()=>modal.current?.close()}><X size={17}/>Close</button>
      </div>
      <div className="sticky left-0 my-3">{controls()}</div>
      <div className={"mx-auto mb-4 "+(zoom?certificate?"w-[1750px]":"w-[638px]":certificate?"w-[96%]":"w-[90%] max-w-[390px]")}>{picture()}</div>
    </dialog>
  </div>
}

