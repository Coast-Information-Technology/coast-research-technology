"use client";

import VisitPicker from "./VisitPicker";
import {validVisit} from "@/lib/visits";
import { academicLevels, groups, levels, programmeOptions } from "@/lib/academy-options";
import { useEffect, useRef, useState, type FormEvent } from "react";
import PathFinderForm from "./PathFinderForm";
import Link from "next/link";
import {inbox,contactEmail} from "@/lib/enquiry-routing";

import {services,serviceFor} from "@/lib/engineering";
import type {Prices} from "@/lib/service-pricing";

const prompts: Record<string,string[]> = {
  training:["Programme of interest","Current experience","Preferred start period"],
  engineering:["When would you like to begin?","Target completion date","Reference website or project (optional)"],
  introduction:["Role or project","Engagement type","Expected start date","Work location or remote","Compensation range (optional)"],
  siwes:["Institution","Preferred programme","Current level","Placement duration","Proposed start date","Do you have a personal laptop?"],
  talent:["Role and skills needed","Number of people","Work arrangement and hiring timeline"],
  verification:["What needs checking?","Who do you represent?","Why is confirmation needed?"],
  partnership:["Type of partnership","Proposed timeline"],
  general:["Subject"],
  appointment:["Meeting purpose","Expected attendees"]
};

const placementFields:Record<string,[string,string]> = {
  "Your name":["Full name","Enter your name as it appears on your school records."],
  "Email address":["Email address","CRT Academy will send its reply here."],
  "Phone (optional)":["Phone number (optional)","Enter a number we can call if we need more information."],
  "Institution":["Name of your institution","Write the full name of your university or polytechnic, for example, University of Ibadan."],
  "Current level":["Current academic level","Select your present year of study. ND means National Diploma and HND means Higher National Diploma."],
  "Preferred programme":["Preferred CRT training programme","Choose what you want to learn at CRT during your placement. The options are grouped by professional and accelerator programmes."],
  "Placement duration":["Required IT/SIWES duration","How long does your school require you to spend on placement? For example, 3 months or 24 weeks."],
  "Proposed start date":["When can you start your placement?","Enter your expected start date, for example, 1 March 2027. If the date is uncertain, enter the month."],
};
const input="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal text-slate-950 focus:border-purple-700";
function AcademyField({label,preset}:{label:string;preset?:string}) {
  if(label==="Current level")return (
    <select required className={input} name={label} defaultValue="">
      <option value="" disabled>Select your academic level</option>
      {academicLevels.map(level=><option key={level}>{level}</option>)}
    </select>
  );
  if(label==="Current experience")return (
    <select required className={input} name={label} defaultValue="">
      <option value="" disabled>Select your level</option>
      {levels.map(([level,description])=><option key={level} value={level}>{level} — {description}</option>)}
    </select>
  );
  return <select required className={input} name={label} defaultValue={programmeOptions.find(item=>item.name===preset)?.value||""}>
    <option value="" disabled>Select a programme</option>
    {groups.map(group=><optgroup label={group.label} key={group.label}>
      {group.options.map(({slug,title,value})=><option key={slug} value={value}>{title}</option>)}
    </optgroup>)}
  </select>;
}
const money=(value:number)=>"₦"+value.toLocaleString("en-US");

export default function Enquiry({topic,title,example,person,prices={},initial,preset}:{prices?:Prices;initial?:string;preset?:string;person?:string;topic:string;title:string;example?:string}) {
  const [service,setService]=useState(initial||"");
  const [expanded,expand]=useState(!initial);
  const [changed,markChanged]=useState(false);
  const current=serviceFor(service);
  const [state,setState]=useState<"idle"|"sending"|"sent"|"failed">("idle");
  const confirmation=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(state==="sent"){
      confirmation.current?.focus({preventScroll:true});
      confirmation.current?.scrollIntoView({block:"start"});
    }
  },[state]);
  const [visitError,setVisitError]=useState(false);
  const guidance=topic==="training" && title==="CRT PathFinder";
  const engineering=topic==="engineering";
  const minimum=prices[service]||0;
  const bands=Array.from(new Set([minimum,200000,500000,1000000,2000000,3000000,5000000,10000000,20000000])).filter(n=>n>0&&n>=minimum).sort((a,b)=>a-b);
  async function send(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(guidance||state==="sending")return;
    const form=event.currentTarget;
    const data=new FormData(form);
    const get=(key:string)=>String(data.get(key)||"").trim();
    if(topic==="siwes" || topic==="training"){
      const programme=get(topic==="siwes"?"Preferred programme":"Programme of interest");
      const level=get(topic==="siwes"?"Current level":"Current experience");
      const validLevel=topic==="siwes"?academicLevels.includes(level):levels.some(([name])=>name===level);
      if(!programmeOptions.some(option=>option.value===programme)||!validLevel){
        setState("failed");return;
      }
    }
    if(topic==="appointment"){
      const valid=validVisit(get("Visit date"),get("Visit time (WAT)"))&&!!get("Meeting purpose");
      setVisitError(!valid);
      if(!valid)return;
    }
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
      "form-name":inbox[topic],website:get("website"),category:topic,topic:title,profile:person||"",
      name:get("Your name"),email:get("Email address"),message:get("Message"),
      details:lines.join("\n"),consent:get("consent")
    });
    if(get("website")||!get("Your name")||!get("Message")){setState("failed");return;}
    setState("sending");
    try{
      const response=topic==="siwes"
        ? await fetch("/.netlify/functions/siwes",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(data.entries()))})
        : await fetch("/enquiries.html",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
      if(!response.ok || (topic==="siwes" && (await response.json()).accepted!==true))throw Error();
      form.reset();setService(initial||"");expand(!initial);markChanged(false);setState("sent");
    }catch{setState("failed");}
  }
  if(state==="sent")return <div ref={confirmation} tabIndex={-1} className="scroll-mt-28 rounded-xl bg-emerald-50 p-6" role="status">
    <h3 className="text-xl font-bold">{topic==="siwes"?"Thank you. Your IT/SIWES enquiry has been submitted to CRT Academy.":"Thank you. Your request has been submitted."}</h3>
    {topic==="siwes"&&<p className="mt-3">You’re done. No appointment is required for this enquiry.</p>}
    <p className="my-3">CRT will respond using the email address you provided.{topic==="appointment"?" Our team will confirm, decline or suggest a different time by email. Please wait for confirmation before visiting.":""}</p>
    <button className="underline" onClick={()=>setState("idle")}>Start another enquiry</button>
  </div>;
  if(guidance)return <PathFinderForm state={state}/>;
  return (
    <form onSubmit={send} method="post" className="space-y-6">
      <p className="break-words text-sm text-slate-700">Prefer email? <a className="font-semibold text-purple-800 underline" href={"mailto:"+contactEmail(topic)+"?subject="+encodeURIComponent(title)}>{contactEmail(topic)}</a></p>
      <input hidden name="website" autoComplete="off" tabIndex={-1}/>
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
      <div className="grid gap-5 sm:grid-cols-2">
        {(["Your name","Email address","Phone (optional)",...(topic==="siwes"?[]:["Organisation (optional)"]),...prompts[topic]]).map(label=>label==="Do you have a personal laptop?"?(
          <fieldset key={label} className="min-w-0">
            <legend className="font-semibold">Can you bring your own laptop to training?</legend>
            <p className="mt-1 text-sm leading-5 text-slate-600">You’ll need it for practical work during your placement.</p>
            <div className="flex gap-6">{["Yes","No"].map(answer=><label key={answer} className="flex min-h-11 items-center gap-2"><input type="radio" required name={label} value={answer}/>{answer}</label>)}</div>
          </fieldset>
        ):(
          <label key={label} className="flex min-w-0 flex-col font-semibold">
            {topic==="siwes" ? <span className="mb-auto">{placementFields[label][0]}
              <span className="mt-1 block text-sm font-normal leading-5 text-slate-600">{placementFields[label][1]}</span>
            </span> : label}
            {["Preferred programme","Programme of interest","Current level","Current experience"].includes(label)
              ? <AcademyField label={label} preset={preset}/>
              : <input className={input} name={label} maxLength={100} required={["Your name","Email address"].includes(label)|| (topic==="siwes" && prompts.siwes.includes(label)) || (topic==="introduction" && prompts.introduction.slice(0,4).includes(label)) || (topic==="verification" && prompts.verification.includes(label)) || (topic==="appointment" && prompts.appointment.includes(label))}
              min={label==="Expected attendees"?1:undefined} type={label==="Expected attendees"?"number":label==="Email address"?"email":label.startsWith("Phone")?"tel":"text"} defaultValue={label.startsWith("Reference")?example:label==="Meeting purpose"||label==="What needs checking?"?preset:undefined}/>}
          </label>
        ))}
      </div>
      {topic==="appointment"&&<><VisitPicker/>{visitError&&<p role="alert">Enter your meeting purpose and choose a future weekday and time.</p>}</>}
      <label className="block font-semibold">{engineering?"What problem should the system solve?":topic==="siwes"?"What would you like to ask CRT Academy?":"Your message"}
        {topic==="siwes"&&<span className="mt-1 block text-sm font-normal leading-5 text-slate-600">Tell us about any requirements from your school or ask about available spaces, fees or placement letters.</span>}
        <textarea name="Message" required rows={4} maxLength={800} className={input} placeholder={engineering?"Who will use it? What do they do today? What should change?":topic==="siwes"?"Can CRT sign my logbook and provide a placement letter?":"Tell us how we can help."}/>
      </label>
      <p className="text-sm leading-6">Read how CRT uses your details in our <Link className="font-semibold underline" href="/privacy" target="_blank" rel="noopener">privacy notice</Link>.</p>
      <label className="flex items-start gap-3"><input className="mt-1" type="checkbox" name="consent" required/>CRT may contact me about this enquiry.</label>
      <button disabled={state==="sending"} className="rounded-lg bg-purple-800 px-6 py-3 font-semibold text-white hover:bg-purple-950 disabled:opacity-60">{state==="sending"?"Sending…":topic==="introduction"?"Request an introduction":topic==="appointment"?"Request appointment":topic==="siwes"?"Send IT/SIWES enquiry":"Send enquiry"}</button>
      {state==="failed"&&<p role="alert">We couldn’t confirm your submission. Your answers are still here. Check the fields and try again, or {topic==="siwes"?<a className="underline" href={"mailto:"+contactEmail(topic)}>email CRT Academy</a>:<a className="underline" href="#contact-options">contact CRT directly</a>}.</p>}
    </form>
  );
}

