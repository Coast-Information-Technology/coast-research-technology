"use client";

import { useState, type FormEvent } from "react";
import VisitPicker from "./VisitPicker";
import Link from "next/link";
import {inbox} from "@/lib/enquiry-routing";

import {services,serviceFor} from "@/lib/engineering";
import type {Prices} from "@/lib/service-pricing";

const prompts: Record<string,string[]> = {
  training:["Programme of interest","Current experience","Preferred start period"],
  engineering:["When would you like to begin?","Target completion date","Reference website or project (optional)"],
  introduction:["Role or project","Engagement type","Expected start date","Work location or remote","Compensation range (optional)"],
  siwes:["Institution and course","Current level","Placement duration","Proposed start date","Area of interest","Do you have a personal laptop?"],
  talent:["Role and skills needed","Number of people","Work arrangement and hiring timeline"],
  verification:["What needs checking?","Who do you represent?","Why is confirmation needed?"],
  partnership:["Type of partnership","Proposed timeline"],
  general:["Subject"],
  appointment:[]
};

const input="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal text-slate-950 focus:border-purple-700";
const money=(value:number)=>"₦"+value.toLocaleString("en-US");

export default function Enquiry({topic,title,example,person,prices={},initial,preset}:{prices?:Prices;initial?:string;preset?:string;person?:string;topic:string;title:string;example?:string}) {
  const [service,setService]=useState(initial||"");
  const [expanded,expand]=useState(!initial);
  const [changed,markChanged]=useState(false);
  const current=serviceFor(service);
  const [state,setState]=useState<"idle"|"sending"|"sent"|"failed">("idle");
  const [reference,setReference]=useState("");
  const appointment=topic==="appointment";
  const [scheduleVersion,refreshSchedule]=useState(0);
  const [unavailable,setUnavailable]=useState(false);
  const guidance=topic==="training" && title==="CRT PathFinder";
  const engineering=topic==="engineering";
  const minimum=prices[service]||0;
  const bands=Array.from(new Set([minimum,200000,500000,1000000,2000000,3000000,5000000,10000000,20000000])).filter(n=>n>0&&n>=minimum).sort((a,b)=>a-b);
  async function send(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(state==="sending")return;
    const form=event.currentTarget;
    const data=new FormData(form);
    const get=(key:string)=>String(data.get(key)||"").trim();
    const lines:string[]=[];
    if(engineering){
      lines.push("Service: "+(current?.title||"Help me decide"),"Service code: "+(current?.slug||"undecided"),
        "Starting price: "+(minimum?money(minimum):"Assessment"),"Selection: "+(initial&&!changed?"Automatic":"Manual"),
        "Source: "+(example?"Project · "+example:initial?"/systems-engineering/"+initial:"General enquiry"));
    }
    data.forEach((value,label)=>{
      if(value&&!["Your name","Email address","Message","consent","website"].includes(label))lines.push(label+": "+value);
    });
    const body=new URLSearchParams({
      "form-name":inbox[topic],website:get("website"),topic:title,profile:person||"",
      name:get("Your name"),email:get("Email address"),message:get("Message")||(appointment?get("Meeting purpose"):""),
      details:lines.join("\n"),consent:get("consent")
    });
    if(get("website")||!get("Your name")||!get("Message")){setState("failed");return;}
    setState("sending");
    try{
      if(appointment){
        if(!get("Visit time (WAT)")){setUnavailable(true);setState("idle");return;}
        setUnavailable(false);
        const result=await fetch("/api/visit-days",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
          action:"request",slot:get("Visit date")+"T"+get("Visit time (WAT)"),name:get("Your name"),email:get("Email address"),
          phone:get("Phone"),reason:get("Message"),purpose:get("Meeting purpose"),attendees:get("Expected attendees"),
          organisation:get("Organisation (optional)"),website:get("website"),consent:get("consent")
        })});
        if(result.status===409||!get("Visit time (WAT)")){
          setUnavailable(true);
          refreshSchedule(value=>value+1);
          setState("idle");
          return;
        }
        if(!result.ok)throw Error();
        setReference((await result.json()).ref);
        setState("sent");
        return;
      }
      const response=await fetch("/enquiries.html",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
      if(!response.ok)throw Error();
      form.reset();setService(initial||"");expand(!initial);markChanged(false);setState("sent");
    }catch{setState("failed");}
  }
  if(state==="sent")return <div className="rounded-xl bg-emerald-50 p-6" role="status">
    <h3 className="text-xl font-bold">Thank you. Your request has been submitted.</h3>
    {appointment&&<p className="break-all">Pending review · Reference {reference}</p>}
    <p className="my-3">CRT will respond using the email address you provided.{topic==="appointment"?" Please wait for confirmation before visiting.":""}</p>
    <button className="underline" onClick={()=>setState("idle")}>Start another enquiry</button>
  </div>;
  return (
    <form onSubmit={send} method="post" className="space-y-6">
      <input hidden name="website" autoComplete="off" tabIndex={-1}/>
      {appointment&&<VisitPicker key={scheduleVersion} input={input} preset={preset}/>}
      {unavailable&&<p role="alert">Please choose an available day and time before sending your request.</p>}
      {engineering && <fieldset id="project-pricing" className="min-w-0 scroll-mt-24">
        <legend className="mb-4 font-semibold">{expanded?"What would you like to build or improve?":"Your selected service"}</legend>
        {current&&!expanded&&<div className="rounded-2xl border border-purple-200 bg-purple-50 p-6">
          <h3 className="text-xl font-bold text-purple-950">{current.title}</h3>
          <p className="my-3 leading-7">{current.description}</p>
          <div className="flex flex-wrap justify-between gap-3 font-semibold text-purple-900">
            <span>{minimum?"From "+money(minimum):"Priced after assessment"}</span>
            <button type="button" className="underline underline-offset-4" onClick={()=>expand(true)}>Change service ↓</button>
          </div>
        </div>}
        {expanded&&<div className="grid gap-3 sm:grid-cols-2">
          {[...services,{slug:"",title:"Help me decide",description:"Tell us the problem you want to solve. We’ll help you work out what you need."}].map(item=>(
            <label key={item.slug} className={"flex cursor-pointer items-start gap-3 rounded-xl border p-4 "+(service===item.slug?"border-purple-700 bg-purple-50":"border-slate-200")}>
              <input type="radio" className="mt-1.5 accent-purple-800" name="Project" checked={service===item.slug} value={item.title} onChange={()=>{setService(item.slug);markChanged(true);}}/>
              <span><strong>{item.title}</strong><span className="my-2 block text-sm leading-6 text-slate-700">{item.description}</span>
              <span className="text-sm font-semibold text-purple-800">{prices[item.slug]?"From "+money(prices[item.slug]!):"After assessment"}</span></span>
            </label>
          ))}
        </div>}
        <p className="my-5 text-sm leading-6 text-slate-600">Features, integrations and user roles affect cost. Hosting, subscriptions and maintenance may be quoted separately.</p>
        <label className="block font-semibold">Estimated budget
          <select key={service} className={input} name="Budget">
            <option>Not sure yet</option>
            {bands.map((n,i)=><option key={n}>{money(n)+(bands[i+1]?" to under "+money(bands[i+1]):" or more")}</option>)}
          </select>
        </label>
        <p aria-live="polite" className="mt-2 text-sm text-purple-900">{minimum?"Starting price · "+money(minimum)+".":"We’ll help you estimate the cost."}</p>
        {current&&<label key={service} className="mt-5 block font-semibold">{current.question}<textarea className={input} name={current.question} rows={2} maxLength={450} placeholder="Share what you know so far (optional)"/></label>}
      </fieldset>}
      {topic==="verification" && <p className="rounded-lg bg-purple-50 p-4 leading-7">Tell us what you need to confirm, why you need it and what happened when you tried to verify it. Please leave out the holder’s name, ID photo and certificate number. If we need those details, we’ll email you with instructions for sharing them privately. <Link className="font-semibold underline" href="/verification">Read the verification guide</Link></p>}
      {person && <div className="rounded-xl bg-purple-50 p-5 leading-7"><strong>Introduction request · {person}</strong><p>Tell us about the role or project you have in mind for {person} CRT will check availability and ask whether they would like an introduction. We’ll email you with the next step.</p></div>}
      {topic==="siwes" && <div className="rounded-xl bg-purple-50 p-5 leading-7">
        <h3 className="text-xl font-bold">Industrial Training (IT / SIWES)</h3>
        <p className="my-3">University and polytechnic students can complete their placement at CRT by enrolling in structured technical training. You’ll work on practical assignments and projects with supervision, reviews and feedback.</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>Training fee</strong> · ₦200,000 for three months, payable by the student. Ask about other durations or resuming after a break.</li>
          <li>Attend in person on weekdays in Ibadan. There are no weekend classes.</li>
          <li>Bring your own laptop for practical sessions.</li>
          <li>Placement depends on admission and available spaces. Please wait for confirmation from CRT.</li>
        </ul>
      </div>}
      {topic==="training" && <p>Classes take place in Ibadan. Bring a personal laptop for practical work.</p>}
      {guidance&&<fieldset className="space-y-5">
        <legend className="mb-4 text-xl font-semibold">What interests you?</legend>
        <p>Imagine a business is expanding. Which jobs would you like to try? Choose as many as you like.</p>
        <div className="grid gap-3 sm:grid-cols-2">{[
          "Build an application to manage orders","Investigate unusual account activity","Explain why sales changed","Forecast customer demand","Organise and protect business records","Create a mobile booking app","I’m still exploring"
        ].map(task=><label className="flex items-start gap-3 rounded-xl border border-purple-200 p-4" key={task}><input type="checkbox" name="Interest" value={task} className="mt-1 accent-purple-800"/>{task}</label>)}</div>
        {["What have you studied or tried so far?","What comes naturally to you?","How do you like to work and learn?","How much time can you set aside for weekday classes and practice?"].map(question=>
          <label key={question} className="block font-semibold">{question}<input className={input} name={question} maxLength={180} placeholder="Optional"/></label>)}
        <p className="text-sm text-slate-700">Your answers go to CRT admissions with your email so an adviser can respond. Please leave out sensitive personal details.</p>
      </fieldset>}
      <div className="grid gap-5 sm:grid-cols-2">
        {(guidance?["Your name","Email address"]:["Your name","Email address",appointment?"Phone":"Phone (optional)","Organisation (optional)",...prompts[topic]]).map(label=>(
          <label key={label} className="min-w-0 font-semibold">{label}
            <input className={input} name={label} pattern={label==="Phone"?"[+0-9 ()\\\\-]{7,25}":undefined} maxLength={100} required={["Your name","Email address"].includes(label)|| (topic==="siwes" && prompts.siwes.includes(label)) || (topic==="introduction" && prompts.introduction.slice(0,4).includes(label)) || (topic==="verification" && prompts.verification.includes(label)) || (appointment && label==="Phone")}
              type={label==="Email address"?"email":label.startsWith("Phone")?"tel":"text"} defaultValue={label.startsWith("Reference")?example:label==="Programme of interest"||label==="What needs checking?"?preset:undefined}/>
          </label>
        ))}
      </div>
      <label className="block font-semibold">{guidance?"What would you like to achieve or get help with?":engineering?"What problem should the system solve?":appointment?"Why would you like to visit CRT?":"Your message"}
        <textarea name="Message" required rows={4} maxLength={800} className={input} placeholder={engineering?"Who will use it? What do they do today? What should change?":"Tell us how we can help."}/>
      </label>
      <label className="flex items-start gap-3"><input className="mt-1" type="checkbox" name="consent" required/>CRT may contact me about this enquiry.</label>
      <button disabled={state==="sending"} className="rounded-lg bg-purple-800 px-6 py-3 font-semibold text-white hover:bg-purple-950 disabled:opacity-60">{state==="sending"?"Sending…":guidance?"Request programme guidance":topic==="introduction"?"Request an introduction":topic==="appointment"?"Request appointment":"Send enquiry"}</button>
      {state==="failed"&&<p role="alert">We couldn’t confirm your submission. Check the fields and your connection, or <a className="underline" href="#contact-options">contact CRT directly</a>.</p>}
    </form>
  );
}
