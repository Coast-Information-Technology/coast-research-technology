"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

const services: [string,string,number][] = [
  ["Website","Present your business, services or portfolio and collect enquiries.",200000],
  ["Web application","Let people sign in, book services or manage accounts online.",2000000],
  ["Mobile application","Build an app for Android or iOS.",2000000],
  ["API development and integration","Connect software to payments or other services.",2000000],
  ["Internal business system","Manage inventory, staff, approvals or reports.",2000000],
  ["Business process automation","Build a web app to automate tasks such as approvals, reconciliation and reporting.",3000000],
  ["Improve an existing system","Repair, extend or maintain software you already use.",0],
  ["Help me decide","Tell us about the problem and we’ll suggest an approach.",0]
];
const prompts: Record<string,string[]> = {
  training:["Programme of interest","Current experience","Preferred start period"],
  engineering:["When would you like to begin?","Target completion date","Reference website or project (optional)"],
  introduction:["Role or project","Engagement type","Expected start date","Work location or remote","Compensation range (optional)"],
  siwes:["Institution and course","Current level","Placement duration","Proposed start date","Area of interest","Do you have a personal laptop?"],
  talent:["Role and skills needed","Number of people","Work arrangement and hiring timeline"],
  verification:["What needs checking?","Who do you represent?","Why is confirmation needed?"],
  partnership:["Type of partnership","Proposed timeline"],
  general:["Subject"],
  appointment:["Meeting purpose","Preferred weekday and time (WAT)","Expected attendees"]
};
const inbox:Record<string,string>={
  training:"crt-training",siwes:"crt-training",engineering:"crt-projects",
  talent:"crt-talent",introduction:"crt-talent",verification:"crt-general",
  partnership:"crt-general",general:"crt-general",appointment:"crt-appointments"
};
const input="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal text-slate-950 focus:border-purple-700";
const money=(value:number)=>"₦"+value.toLocaleString("en-US");

export default function Enquiry({topic,title,example,person}:{person?:string;topic:string;title:string;example?:string}) {
  const [service,setService]=useState(7);
  const [state,setState]=useState<"idle"|"sending"|"sent"|"failed">("idle");
  const engineering=topic==="engineering";
  const minimum=services[service][2];
  const bands=[200000,500000,1000000,2000000,3000000,5000000,10000000,20000000].filter(n=>n>=minimum);
  async function send(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(state==="sending")return;
    const form=event.currentTarget;
    const data=new FormData(form);
    const get=(key:string)=>String(data.get(key)||"").trim();
    const lines:string[]=[];
    data.forEach((value,label)=>{
      if(value&&!["Your name","Email address","Message","consent","website"].includes(label))lines.push(label+": "+value);
    });
    const body=new URLSearchParams({
      "form-name":inbox[topic],website:get("website"),topic:title,profile:person||"",
      name:get("Your name"),email:get("Email address"),message:get("Message"),
      details:lines.join("\n"),consent:get("consent")
    });
    if(get("website")||!get("Your name")||!get("Message")){setState("failed");return;}
    setState("sending");
    try{
      const response=await fetch("/enquiries.html",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body});
      if(!response.ok)throw Error();
      form.reset();setService(7);setState("sent");
    }catch{setState("failed");}
  }
  if(state==="sent")return <div className="rounded-xl bg-emerald-50 p-6" role="status">
    <h3 className="text-xl font-bold">Thank you. Your request has been submitted.</h3>
    <p className="my-3">CRT will respond using the email address you provided.{topic==="appointment"?" Please wait for confirmation before visiting.":""}</p>
    <button className="underline" onClick={()=>setState("idle")}>Start another enquiry</button>
  </div>;
  return (
    <form onSubmit={send} method="post" className="space-y-6">
      <input hidden name="website" autoComplete="off" tabIndex={-1}/>
      {engineering && <fieldset id="project-pricing" className="min-w-0 scroll-mt-24">
        <legend className="mb-4 leading-7">Choose the closest match. We’ll confirm the scope and price with you before work begins.</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map(([label,description,price],i)=>(
            <label key={label} className={"flex cursor-pointer items-start gap-3 rounded-xl border p-4 "+(service===i?"border-purple-700 bg-purple-50":"border-slate-200")}>
              <input type="radio" className="mt-1.5 accent-purple-800" name="Project" checked={service===i} value={label} onChange={()=>setService(i)}/>
              <span><strong>{label}</strong><span className="my-2 block text-sm leading-6 text-slate-700">{description}</span>
              <span className="text-sm font-semibold text-purple-800">{price?"From "+money(price):"After assessment"}</span></span>
            </label>
          ))}
        </div>
        <p className="my-5 text-sm leading-6 text-slate-600">Features, integrations and user roles affect cost. Hosting, subscriptions and maintenance may be quoted separately. Most informational websites start in the ₦200,000–₦500,000 range.</p>
        <label className="block font-semibold">Estimated budget
          <select key={service} className={input} name="Budget">
            <option>Not sure yet</option>
            {bands.map((n,i)=><option key={n}>{money(n)+(bands[i+1]?" to under "+money(bands[i+1]):" or more")}</option>)}
          </select>
        </label>
        <p aria-live="polite" className="mt-2 text-sm text-purple-900">{minimum?services[service][0]+" projects start at "+money(minimum)+".":"We’ll help you estimate the cost."}</p>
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
        {["Your name","Email address","Phone (optional)","Organisation (optional)",...prompts[topic]].map(label=>(
          <label key={label} className="min-w-0 font-semibold">{label}
            <input className={input} name={label} maxLength={100} required={["Your name","Email address"].includes(label)|| (topic==="siwes" && prompts.siwes.includes(label)) || (topic==="introduction" && prompts.introduction.slice(0,4).includes(label)) || (topic==="verification" && prompts.verification.includes(label)) || (topic==="appointment" && prompts.appointment.includes(label))}
              type={label==="Email address"?"email":label.startsWith("Phone")?"tel":"text"} defaultValue={label.startsWith("Reference")?example:undefined}/>
          </label>
        ))}
      </div>
      <label className="block font-semibold">{engineering?"What problem should the system solve?":"Your message"}
        <textarea name="Message" required rows={4} maxLength={800} className={input} placeholder={engineering?"Who will use it? What do they do today? What should change?":"Tell us how we can help."}/>
      </label>
      <label className="flex items-start gap-3"><input className="mt-1" type="checkbox" name="consent" required/>CRT may contact me about this enquiry.</label>
      <button disabled={state==="sending"} className="rounded-lg bg-purple-800 px-6 py-3 font-semibold text-white hover:bg-purple-950 disabled:opacity-60">{state==="sending"?"Sending…":topic==="introduction"?"Request an introduction":topic==="appointment"?"Request appointment":"Send enquiry"}</button>
      {state==="failed"&&<p role="alert">We couldn’t confirm your submission. Check the fields and your connection, or <a className="underline" href="#contact-options">contact CRT directly</a>.</p>}
    </form>
  );
}
