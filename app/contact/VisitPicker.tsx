// app/contact/VisitPicker.tsx
// Office visit request fields shared by admissions and general visitors.
"use client";
import {useEffect,useState} from "react";

type Days = Record<string,string[]>;
const format = new Intl.DateTimeFormat("en-GB",{weekday:"short",day:"numeric",month:"short",timeZone:"Africa/Lagos"});
const choice = "cursor-pointer rounded-lg border border-slate-300 bg-white px-3 py-3 text-center text-sm font-semibold peer-checked:border-purple-800 peer-checked:bg-purple-800 peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-purple-500 peer-focus-visible:ring-offset-2";

/** Refresh the schedule before sending a request. */
export async function visitDays():Promise<Days>{
  const response=await fetch("/api/visit-days",{cache:"no-store"});
  if(!response.ok) throw Error();
  return response.json();
}

/** Choose a date before a time. Changing days clears the previous time. */
export default function VisitPicker({preset,input}:{preset?:string;input:string}){
  const [days,setDays]=useState<Days>();
  const [date,setDate]=useState("");
  const [attempt,setAttempt]=useState(0);
  useEffect(()=>{
    let active=true;
    visitDays().then(value=>{if(active)setDays(value)}).catch(()=>{if(active)setDays({})});
    return ()=>{active=false};
  },[attempt]);
  return <>
    <label className="block font-semibold">Meeting purpose
      <select className={input} name="Meeting purpose" required defaultValue={preset||""}>
        <option value="">Choose a purpose</option>
        {["Admissions discussion","Training consultation","Systems engineering discussion","Project meeting","Partnership meeting","Talent discussion","Administrative meeting","Other"].map(item=><option key={item}>{item}</option>)}
      </select>
    </label>
    <fieldset>
      <legend className="text-lg font-semibold">Available days to request</legend>
      <p className="mb-4 mt-1 text-sm">Next four weeks · Monday to Friday · Subject to confirmation and public holidays.</p>
      {!days?<p role="status">Loading dates…</p>:Object.keys(days).length===0?
        <p role="alert">No dates available. <button type="button" className="underline" onClick={()=>{setDays(undefined);setAttempt(attempt+1)}}>Try again</button> or <a className="underline" href="#contact-options">contact CRT</a>.</p>:
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5">
          {Object.keys(days).map(day=><label key={day} className="grid">
            <input type="radio" className="peer sr-only" name="Visit date" required value={day} checked={day===date} onChange={()=>setDate(day)}/>
            <span className={choice}>{format.format(new Date(day))}</span>
          </label>)}
        </div>}
    </fieldset>
    {date&&days&&<fieldset key={date}>
      <legend className="mb-3 font-semibold">Preferred time · Nigeria (WAT)</legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {days[date].map(time=><label key={time} className="grid">
          <input type="radio" className="peer sr-only" name="Visit time (WAT)" required value={time}/>
          <span className={choice}>{time}</span>
        </label>)}
      </div>
    </fieldset>}
    <label className="block font-semibold">Number of visitors, including you
      <input type="number" className={input} name="Expected attendees" min="1" required defaultValue="1"/>
    </label>
  </>;
}
