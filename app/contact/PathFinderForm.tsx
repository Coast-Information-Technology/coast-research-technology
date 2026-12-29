// app/contact/PathFinderForm.tsx
// Keep each step mounted so the existing enquiry handler receives all answers together.
"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const steps=["Your interests","Your background","Your goals and availability","How can we reach you?"];
const input="mt-2 block w-full rounded-lg border border-slate-300 bg-white p-3 font-normal focus:border-purple-700";
const primary="inline-flex items-center justify-center gap-2 rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white hover:bg-purple-950 disabled:opacity-60";
const activities=[
  "Build an application to manage orders","Investigate unusual account activity","Explain why sales changed",
  "Forecast customer demand","Organise and protect business records","Create a mobile booking app","I’m still exploring"
];
const availability="How much time can you set aside for weekday classes and practice?";

/** Validate the visible step and send one request after the visitor gives consent. */
export default function PathFinderForm({send,state}:{
  send:(event:FormEvent<HTMLFormElement>)=>Promise<void>;
  state:"idle"|"sending"|"failed";
}){
  const [step,setStep]=useState(0);
  const heading=useRef<HTMLHeadingElement>(null);
  const moved=useRef(false);
  const busy=state==="sending";
  const last=step===steps.length-1;
  useEffect(()=>{
    if(!moved.current)return;
    heading.current?.focus({preventScroll:true});
    heading.current?.scrollIntoView({block:"start"});
  },[step]);

  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    if(busy)return;
    const visible=event.currentTarget.querySelectorAll<HTMLInputElement|HTMLTextAreaElement>("input,textarea");
    for(const field of Array.from(visible)){
      if(!field.closest("[hidden]")&&!field.reportValidity())return;
    }
    if(last){void send(event);return}
    moved.current=true;
    setStep(step+1);
  }

  return <form method="post" noValidate onSubmit={submit} aria-labelledby="guidance-step">
    <input hidden name="website" autoComplete="off" tabIndex={-1}/>
    <h3 id="guidance-step" ref={heading} tabIndex={-1} className="scroll-mt-28 text-xl font-semibold outline-none">
      <span className="mb-2 block text-sm font-semibold text-purple-800">Step {step+1} of {steps.length}</span>
      {steps[step]}
    </h3>
    <div aria-hidden="true" className="mb-6 mt-4 flex gap-2">{steps.map((label,i)=>
      <span key={label} className={"h-1.5 flex-1 rounded-full "+(i<=step?"bg-purple-700":"bg-slate-200")}/>)}</div>
    <fieldset hidden={step!==0} className="min-w-0">
      <legend className="mb-4 leading-6">Imagine a business is growing. Which tasks would you enjoy? Choose as many as you like.</legend>
      <div className="grid gap-3 sm:grid-cols-2">{activities.map(task=>
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-purple-200 bg-white p-4 hover:border-purple-600" key={task}>
          <input type="checkbox" name="Interest" value={task} className="mt-1 accent-purple-800"/>{task}
        </label>)}</div>
    </fieldset>
    <div hidden={step!==1}>
      <p className="mb-5 text-sm text-slate-700">No technical experience is required. These questions are optional.</p>
      {["What have you studied or tried so far?","What comes naturally to you?","How do you like to work and learn?"].map(question=>
        <label key={question} className="mb-5 block font-semibold">{question}
          <input className={input} name={question} maxLength={180}/>
        </label>)}
    </div>
    <div hidden={step!==2}>
      <label className="mb-5 block font-semibold">What would you like to achieve or get help with?
        <textarea name="Message" required={step===2} rows={3} maxLength={800} className={input}
          onChange={e=>e.currentTarget.setCustomValidity(e.currentTarget.value.trim()?"":"Please tell us what you’d like help with.")}
          placeholder="For example, I enjoy working with numbers and want to explore careers in data."/>
      </label>
      <label className="block font-semibold">{availability} (optional)
        <input className={input} name={availability} maxLength={180}/>
      </label>
    </div>
    <div hidden={!last}>
      <p className="mb-5 leading-6">A CRT adviser will review your answers and email you programme recommendations. Please leave out sensitive personal details.</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="min-w-0 font-semibold">Your name<input className={input} name="Your name" autoComplete="name" maxLength={100} pattern={".*\\S.*"} required={last}/></label>
        <label className="min-w-0 font-semibold">Email address<input className={input} name="Email address" type="email" autoComplete="email" maxLength={100} required={last}/></label>
      </div>
      <label className="mt-5 flex items-start gap-3"><input className="mt-1 accent-purple-800" type="checkbox" name="consent" required={last}/>CRT may contact me about this enquiry.</label>
      {state==="failed"&&<p role="alert" className="mt-4">We couldn’t confirm your submission. Check your connection and try again, or <a className="underline" href="/contact?inquiry=training#start-conversation">contact CRT</a>.</p>}
    </div>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-5">
      {step>0&&<button disabled={busy} type="button" className="inline-flex items-center gap-2 py-3 font-semibold text-purple-800" onClick={()=>setStep(step-1)}><ArrowLeft size={17} aria-hidden="true"/>Back</button>}
      <button disabled={busy} type="submit" className={primary+" ml-auto"}>{busy?"Sending…":last?"Request programme guidance":"Next"}{!last&&<ArrowRight size={17} aria-hidden="true"/>}</button>
    </div>
  </form>
}
