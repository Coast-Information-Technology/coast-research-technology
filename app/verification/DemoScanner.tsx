"use client";

import {useEffect,useRef,useState} from "react";
import {Portrait} from "@/components/TalentPortrait";
import {people} from "@/lib/talent";

const matrices=[["111111100100000111010101001111111","100000101101100001000100101000001","101110100111001010011111001011101","101110101101000011010011101011101","101110100010111100111111101011101","100000101010011110001100001000001","111111101010101010101010101111111","000000000000110100111100100000000","111110111110101101010011010101010","001101001100000110111111001000111","001001100101100000001100111111010","111111000111001010000101000100100","000100111101000001010000110111000","000010011110111101111001001000011","011111100000011100000010001000010","110010011010110010001110110000100","101011101110101001001011110010010","011111011100000011111111001001011","010010100111100111001010100101010","100100000001001100000100011100100","011000100111000101100011100010010","111111010010111011011101001001011","101001101010011110001110111001010","100101010010110000010110001011100","101101111000101101000010111110001","000000001100000011111111100010101","111111101111100110101001101011010","100000100101001000000101100011100","101110101011000111010010111111001","101110101000111010111001110110111","101110101100011110000101101100000","100000101010110000111110011101100","111111101110101101100011101001010"],["111111101110111111001001001111111","100000101110010001011000101000001","101110101011001101111100101011101","101110101101010100110000001011101","101110100000011110100011101011101","100000101001101010010000001000001","111111101010101010101010101111111","000000000100101111011111000000000","110011100001000001001111000101111","111100011110110110100011010100100","110111110001110101101111011100110","001110000011001011100110100111000","101001110010100001001100101011011","110101001000011111100101010100000","110010110010010101100001101011110","110100010100101111101101010011000","100010100011000101010111101110001","010110010110111111100011010101000","110100100001100110101001000110110","011001000011001001100111111111000","101000111110100001111111111110001","101110000100001111000001010101000","000111110010011101101101011010110","000011000000100111110101101000000","111101100011011101011110111110010","000000001000101110100011100010110","111111100011111110001010101010110","100000101101010101100110100010010","101110101010110011001110111111011","101110100110011110100101101010111","101110100010000111100110001111110","100000101000101011111101111110000","111111101101011011011111110101001"]];
const kinds=["id","certificate"];
type Detector = new (options:{formats:string[]})=>{detect:(source:HTMLVideoElement)=>Promise<{rawValue:string}[]>};

export default function DemoScanner({initial}:{initial?:string}){
  const [record,setRecord]=useState(initial && kinds.includes(initial)?initial:"");
  const [active,setActive]=useState(false);
  const [notice,setNotice]=useState("");
  const video=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    if(!active)return;
    let closed=false,stream:MediaStream|undefined,timer:number|undefined;
    const stop=()=>{closed=true;window.clearTimeout(timer);stream?.getTracks().forEach(track=>track.stop());};
    const fallback="Use your phone’s camera to scan a demo code on another screen, or choose a preview below.";
    async function start(){
      try{
        const Reader=(window as Window & {BarcodeDetector?:Detector}).BarcodeDetector;
        if(!Reader || !navigator.mediaDevices?.getUserMedia)throw Error();
        const reader=new Reader({formats:["qr_code"]});
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
        if(closed || !video.current){stop();return;}
        const source=video.current;
        source.srcObject=stream;
        await source.play();
        const read=async ():Promise<void>=>{
          if(closed)return;
          try{
            const [hit]=await reader.detect(source);
            if(closed)return;
            if(hit){
              const match=kinds.find(kind=>hit.rawValue==="https://crt-public.netlify.app/verification?demo="+kind+"#scan");
              if(match)setRecord(match);
              else setNotice("This is not a CRT demo code. For a real record, request verification support below.");
              setActive(false);return;
            }
            timer=window.setTimeout(read,300);
          }catch{if(!closed){setActive(false);setNotice(fallback);}}
        };
        await read();
      }catch{if(!closed){setActive(false);setNotice("Camera scanning is unavailable. "+fallback);}}
    }
    void start();
    const hide=()=>{if(document.hidden)setActive(false);};
    document.addEventListener("visibilitychange",hide);
    return ()=>{stop();document.removeEventListener("visibilitychange",hide);};
  },[active]);
  const id=record==="id";
  return <section id="scan" className="mb-10 scroll-mt-24 rounded-2xl bg-purple-950 p-6 text-white sm:p-9">
    <div className="grid items-center gap-6 md:grid-cols-2">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-purple-200">QR verification · Demo only</p>
        <h2 className="mt-3 text-3xl font-semibold">I have a QR code</h2>
        <p className="my-4 leading-7 text-purple-100">Try a demo ID or certificate. Allow camera access and point it at a demo code on another screen. Images stay on your device. For real credentials, contact CRT below.</p>
        <button className="rounded-lg bg-white px-5 py-3 font-semibold text-purple-950" onClick={()=>{setNotice("");setRecord("");setActive(!active);}}>{active?"Stop camera":"Scan QR code"}</button>
        <p role="status" className="mt-3 text-sm leading-6">{notice}</p>
      </div>
      {active?<video className="w-full rounded-xl" aria-label="QR scanner" ref={video} muted playsInline/>:
      record?<article aria-live="polite" className="rounded-xl bg-white p-6 text-slate-950">
        <p className="text-sm font-bold text-purple-800">Fictional {id?"student ID":"certificate"} · Demo only</p>
        <div className="my-4 flex flex-wrap items-center gap-4"><Portrait person={people[0]}/><div><h3 className="text-xl font-bold">Tomi A.</h3><p>Data Analytics</p></div></div>
        <p>{id?"Student · DEMO-ID-001":"Certificate · DEMO-CERT-001"}</p>
        <p className="my-2">{id?"Card status · Active (demo)":"Programme completed · July 2026 (demo)"}</p>
        <p className="text-sm text-slate-600">Illustration only. This cannot confirm a real person or qualification.</p>
        <button className="mt-4 font-semibold text-purple-800 underline" onClick={()=>setRecord("")}>Show both demo codes</button>
      </article>:
      <div className="grid grid-cols-2 gap-3">
        {matrices.map((rows,i)=><button key={i} className="rounded-xl bg-white p-2 text-sm font-semibold text-purple-950" onClick={()=>{setNotice("");setRecord(kinds[i]);}}>
          <svg className="mx-auto mb-2 w-full max-w-48" viewBox="-4 -4 41 41" shapeRendering="crispEdges" aria-hidden="true">
            <path fill="black" d={rows.map((row,y)=>row.split("").map((bit,x)=>bit==="1"?"M"+x+" "+y+"h1v1h-1z":"").join("")).join("")}/>
          </svg>
          {i===0?"Preview ID":"Preview certificate"} →
        </button>)}
      </div>}
    </div>
  </section>;
}
