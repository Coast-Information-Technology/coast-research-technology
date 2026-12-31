"use client";
import { useEffect, useState } from "react";
import {localDay,slotOptions,visitsResume} from "@/lib/visits";

const short=new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"});
const long=new Intl.DateTimeFormat("en-GB",{dateStyle:"full",timeZone:"UTC"});

export default function VisitPicker(){
  const [now,setNow]=useState(0);
  const [week,setWeek]=useState(0);
  const [date,setDate]=useState("");
  const [time,setTime]=useState("");
  useEffect(()=>{
    const tick=()=>setNow(Date.now());
    tick();
    const interval=setInterval(tick,30000);
    window.addEventListener("focus",tick);
    return ()=>{clearInterval(interval); window.removeEventListener("focus",tick)};
  },[]);
  const onBreak = now > 0 && localDay(now) < visitsResume;
  const start = onBreak ? Date.parse(visitsResume+"T00:00:00+01:00") : now;
  const days=Array.from({length:7},(_,i)=>localDay(start+(week*7+i)*86400000));
  const options=slotOptions(date,now);
  function choose(day:string){setDate(day);setTime("")}
  return <fieldset className="w-full min-w-0 rounded-xl border border-purple-200 bg-purple-50 p-3 sm:p-6">
    <legend className="sr-only">Choose a preferred visit time</legend>
    <p aria-hidden="true" className="mb-2 text-lg font-semibold leading-snug">Choose a preferred visit time</p>
    <p className="text-sm leading-6">Times are in Ibadan local time (WAT). Public holidays are excluded. CRT checks availability before confirming your visit.</p>
    {onBreak && <p className="mt-3 text-sm font-semibold">Office visits resume on Monday, 11 January 2027.</p>}
    {now>0 && <>
      <div className="my-4 grid grid-cols-2 items-center gap-2 sm:flex sm:justify-between">
        <button type="button" disabled={!week} onClick={()=>{setWeek(week-1);choose("")}} className="min-h-11 rounded-lg border border-purple-300 px-3 text-sm font-semibold disabled:opacity-50">← Earlier</button>
        <span aria-live="polite" className="col-span-2 row-start-1 text-center text-sm font-semibold">{short.format(Date.parse(days[0]))} – {short.format(Date.parse(days[6]))}</span>
        <button type="button" onClick={()=>{setWeek(week+1);choose("")}} className="min-h-11 rounded-lg border border-purple-300 px-3 text-sm font-semibold">Later →</button>
      </div>
      <div className="grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(min(100%,6.25rem),1fr))]">
        {days.map(day=>{
          const available=slotOptions(day,now).length>0;
          return <label key={day} className="relative min-w-0">
            <input className="peer sr-only" type="radio" name="Visit date" value={day} required disabled={!available} checked={available&&day===date} onChange={()=>choose(day)}/>
            <span className="flex min-h-16 cursor-pointer flex-col items-center justify-center rounded-lg border border-slate-300 bg-white px-1 text-center text-sm font-semibold text-slate-950 peer-checked:border-purple-800 peer-checked:bg-purple-800 peer-checked:text-white peer-disabled:cursor-default peer-disabled:opacity-60 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-purple-600">
              {short.format(Date.parse(day))}<span className="text-xs font-normal">{!available?"Closed":day===date?"Selected":"Request"}</span>
            </span>
          </label>
        })}
      </div>
    </>}
    <label className="mt-5 block font-semibold">Preferred time (WAT)
      <select className="mt-2 block min-h-12 w-full min-w-0 max-w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-950" name="Visit time (WAT)" value={options.includes(time)?time:""} required onChange={e=>setTime(e.target.value)}>
        <option value="">{options.length?"Select a time":"Select a date first"}</option>
        {options.map(t=><option key={t} value={t}>{t}</option>)}
      </select>
    </label>
    <p role="status" className="mt-3 text-sm">{options.includes(time)?long.format(Date.parse(date))+" at "+time+" WAT · Subject to confirmation":date&&!options.length?"This day has no remaining times. Choose a later day.":""}</p>
  </fieldset>
}
