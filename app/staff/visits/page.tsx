// app/staff/visits/page.tsx
// Internal visit review. The staff key stays in component memory.
"use client";
import {useState} from "react";
type Visit={_id:string;name:string;purpose:string;reason:string;slot:string;original:string;email:string;phone:string;status:string;organisation:string;attendees:number};
type Schedule={possible:string[];open:string[];taken:string[];requests:Visit[]};
const button="rounded-lg bg-purple-800 px-4 py-2 text-white disabled:opacity-40";
const show=(slot:string)=>slot.replace("T"," ")+" WAT";

/** Staff publish individual times and decide requests after reviewing the reason. */
export default function Visits(){
  const [key,setKey]=useState("");
  const [schedule,setSchedule]=useState<Schedule>();
  const [busy,setBusy]=useState(false);
  const [message,setMessage]=useState("");
  const [date,setDate]=useState("");
  async function run(action:string,slot="",visit?:Visit){
    setBusy(true);setMessage("");
    async function post(command:string){
      const response=await fetch("/api/visit-days",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},
        body:JSON.stringify({action:command,slot,id:visit?._id,status:visit?.status,previous:visit?.slot})});
      if(!response.ok)throw Error(response.status===409?"Availability changed. Refresh the schedule.":response.status===403?"Check your staff key.":"Unable to update. Refresh and check the schedule.");
      return response.json();
    }
    try{
      if(action!=="list")await post(action);
      const next:Schedule=await post("list");
      setSchedule(next);
      if(!next.possible.some(s=>s.startsWith(date))||!date)setDate(next.possible[0].slice(0,10));
      if(visit)setMessage("Decision saved. Contact the visitor to let them know.");
    }catch(e){setMessage((e as Error).message)}
    finally{setBusy(false)}
  }
  return <main className="mx-auto max-w-5xl space-y-6 px-6 py-24 text-slate-900">
    <h1 className="text-3xl font-bold">Office visits</h1>
    <p role="status">{message}</p>
    {!schedule?<form className="space-y-4" onSubmit={e=>{e.preventDefault();run("list")}}>
      <label className="block">Staff key<input className="block rounded border p-3" type="password" required autoComplete="off" value={key} onChange={e=>setKey(e.target.value)}/></label>
      <button disabled={busy} className={button}>Open schedule</button>
    </form>:<>
      <div className="flex gap-4"><button disabled={busy} className={button} onClick={()=>run("list")}>Refresh</button>
      <button disabled={busy} onClick={()=>{setKey("");setSchedule(undefined);setMessage("")}}>Sign out</button></div>
      <h2 className="text-2xl font-semibold">Publish visiting times</h2>
      <p>Choose a weekday and toggle individual times. Only open times appear to visitors. All times are WAT.</p>
      <select aria-label="Weekday" className="rounded border p-3" value={date} onChange={e=>setDate(e.target.value)}>
        {Array.from(new Set(schedule.possible.map(s=>s.slice(0,10)))).map(d=><option key={d}>{d}</option>)}
      </select>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{schedule.possible.filter(s=>s.startsWith(date)).map(s=>{
        const open=schedule.open.includes(s),taken=schedule.taken.includes(s);
        return <button key={s} className={open?button:"rounded-lg border p-2"} disabled={busy||taken} aria-pressed={open} onClick={()=>run(open?"close":"open",s)}>{s.slice(11)} · {taken?"Booked":open?"Open":"Closed"}</button>
      })}</div>
      <h2 className="text-2xl font-semibold">Visit requests</h2>
      <p>Contact visitors directly after each decision. Agree on a new time before rescheduling.</p>
      {!schedule.requests.length&&<p>No requests to review.</p>}
      {schedule.requests.map(v=><article className="space-y-3 break-words rounded-xl border p-5" key={v._id+v.slot+v.status}>
        <h3 className="font-semibold">{v.name} · {v.status} · {show(v.slot)}</h3>
        <p>{v.purpose} · {v.attendees} attending · {v.organisation}</p>
        <p className="whitespace-pre-wrap">{v.reason}</p>
        <p>{v.phone} · {v.email}</p><p className="text-sm">Reference {v._id} · Requested {show(v.original)}</p>
        {v.status==="Pending"&&<div className="flex gap-4"><button className={button} disabled={busy||!schedule.open.includes(v.slot)} onClick={()=>run("Accept",v.slot,v)}>Accept</button>
          <button className="text-red-800" disabled={busy} onClick={()=>{if(window.confirm("Decline this visit?"))run("Decline","",v)}}>Decline</button></div>}
        {v.status!=="Declined"&&<form className="flex flex-wrap gap-3" onSubmit={e=>{e.preventDefault();run("Reschedule",String(new FormData(e.currentTarget).get("target")),v)}}>
          <select className="rounded border p-2" required aria-label="New visit time" name="target" defaultValue=""><option value="">Choose another time</option>
            {schedule.open.filter(s=>s!==v.slot).sort().map(s=><option value={s} key={s}>{show(s)}</option>)}</select>
          <button disabled={busy} className={button}>Reschedule</button></form>}
      </article>)}
    </>}
  </main>
}
