"use client";
import {useEffect,useState,useRef} from "react";
import Link from "next/link";

import {Result,sampleFor,type Sample} from "./Samples";
import {ScanLine} from "lucide-react";
function credential(value:string){
  try{
    const url=new URL(value);
    if(url.protocol!=="https:" || !["coastresearchtechnology.com","www.coastresearchtechnology.com",location.host].includes(url.host) || url.username || url.password)return "";
    return /^\/(profiles|verify|certificates)\/[A-Za-z0-9_-]{4,128}$/.test(url.pathname)?url.pathname:"";
  }catch{return "";}
}

export default function CardScanner(){
  const [active,setActive]=useState(false);
  const [notice,setNotice]=useState("");
  const [path,setPath]=useState("");
  const [sample,setSample]=useState<Sample>();
  const video=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    if(!active)return;
    let closed=false,stream:MediaStream|undefined,timer:number|undefined;
    const stop=()=>{closed=true;window.clearTimeout(timer);stream?.getTracks().forEach(track=>track.stop());};
    const fallback="Try your phone’s camera app or request help from CRT below.";
    async function start(){
      try{
        if(!navigator.mediaDevices?.getUserMedia)throw Error();
        const {default:decode}=await import("jsqr");
        if(closed)return;
        const frame=document.createElement("canvas");
        const ctx=frame.getContext("2d",{willReadFrequently:true});
        if(!ctx)throw Error();
        stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"}},audio:false});
        if(closed || !video.current){stop();return;}
        const source=video.current;
        source.srcObject=stream;
        await source.play();
        const read=async ():Promise<void>=>{
          if(closed)return;
          try{
            if(!source.videoWidth||!source.videoHeight){timer=window.setTimeout(read,250);return;}
            const scale=Math.min(1,960/Math.max(source.videoWidth,source.videoHeight));
            frame.width=Math.round(source.videoWidth*scale);
            frame.height=Math.round(source.videoHeight*scale);
            ctx.drawImage(source,0,0,frame.width,frame.height);
            const hit=decode(ctx.getImageData(0,0,frame.width,frame.height).data,frame.width,frame.height,{inversionAttempts:"dontInvert"});
            if(hit){
              const demo=sampleFor(hit.data);
              const route=credential(hit.data);
              if(demo)setSample(demo);
              else if(route)setPath(route);
              else setNotice("We could not recognise this code. Check that it’s from a CRT certificate or ID card.");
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

  return <section id="scan" className="mb-10 scroll-mt-24 rounded-2xl bg-purple-950 p-7 text-white sm:p-10">
    <h2 className="text-3xl font-semibold">Scan your certificate or ID card</h2>
    <p className="my-4 max-w-2xl leading-7 text-purple-100">Allow camera access and hold the QR code inside the frame. You can practise with a sample shown on another screen. Camera images stay on your device.</p>
    {active&&<video muted playsInline ref={video} className="mb-4 max-h-80 w-full max-w-md rounded-xl bg-black" aria-label="QR camera"/>}
    <button className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-purple-950" onClick={()=>{setNotice("");setPath("");setSample(undefined);setActive(!active);}}><ScanLine size={20}/>{active?"Stop camera":"Scan QR code"}</button>
    <p role="status" className="mt-4">{notice}</p>
    <div aria-live="polite">{sample&&<div className="my-4 max-w-lg"><Result kind={sample}/></div>}</div>
    {path&&<p>Code read. CRT still needs to confirm the record. <Link className="underline" href="/contact?inquiry=verification#start-conversation">Request confirmation →</Link></p>}
    <p className="mt-3 text-sm text-purple-100">CRT staff confirm genuine records on request. <Link className="underline" href="/contact?inquiry=verification#start-conversation">Get verification support</Link></p>
  </section>;
}

