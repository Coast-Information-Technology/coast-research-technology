"use client";
import {useEffect,useState,useRef} from "react";
import Link from "next/link";

type Detector = new (options:{formats:string[]})=>{detect:(source:HTMLVideoElement)=>Promise<{rawValue:string}[]>};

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
  const video=useRef<HTMLVideoElement>(null);
  useEffect(()=>{
    if(!active)return;
    let closed=false,stream:MediaStream|undefined,timer:number|undefined;
    const stop=()=>{closed=true;window.clearTimeout(timer);stream?.getTracks().forEach(track=>track.stop());};
    const fallback="Scan the printed code using your phone’s camera app or request help from CRT below.";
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
              const route=credential(hit.rawValue);
              if(route)setPath(route);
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
    <p className="my-4 max-w-2xl leading-7 text-purple-100">Allow camera access, then hold the printed QR code inside the frame. You can also use your phone’s camera app. Camera images stay on your device.</p>
    {active&&<video muted playsInline ref={video} className="mb-4 max-h-80 w-full max-w-md rounded-xl bg-black" aria-label="QR camera"/>}
    <button className="rounded-lg bg-white px-5 py-3 font-semibold text-purple-950" onClick={()=>{setNotice("");setPath("");setActive(!active);}}>{active?"Stop camera":"Scan QR code"}</button>
    <p role="status" className="mt-4">{notice}</p>
    {path&&<p>Code read. CRT still needs to confirm the record. <Link className="underline" href="/contact?inquiry=verification#start-conversation">Request confirmation →</Link></p>}
    <p className="mt-3 text-sm text-purple-100">Automatic record checks are currently unavailable. <Link className="underline" href="/contact?inquiry=verification#start-conversation">Get verification support</Link></p>
  </section>;
}
