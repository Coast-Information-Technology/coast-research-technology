// components/AccessPreview.tsx
// Isolated UI review. No storage, account creation or booking requests.
"use client";
import {useState} from "react";
import {CalendarDays,Clock,MapPin,ArrowRight,ChevronLeft,ChevronRight,GraduationCap,Briefcase,Users,KeyRound,CheckCircle,ArrowLeft} from "lucide-react";
import styles from "./AccessPreview.module.css";

const roles=[
  {name:"Student",icon:GraduationCap,description:"I’ve enrolled for training and have a student activation code."},
  {name:"Project client",icon:Briefcase,description:"I have a CRT project and a client activation code."},
  {name:"Recruiter",icon:Users,description:"I want to register my organisation to recruit CRT talent."}
];
const purpose=["Admissions discussion","Training consultation","Project meeting","Systems engineering discussion","Partnership meeting","Talent discussion","Administrative meeting","Other"];
const contact=["Full name","Email address","Phone number"];
const accounts=["Organisation","Job title","Organisation website (optional)"];
const passwords=["Password","Confirm password"];
const dates=Array.from({length:28},(_,i)=>new Date(Date.now()+3600000+86400000*(i+1)));
const label=(date:Date,options:Intl.DateTimeFormatOptions)=>date.toLocaleDateString("en-GB",{...options,timeZone:"UTC"});
const available=dates.filter(d=>![0,6].includes(d.getUTCDay())&&d.getUTCDate()%7!==0&&!["01-01","12-25","12-26"].includes(d.toISOString().slice(5,10)));

const months=Array.from(new Set(available.map(d=>d.toISOString().slice(0,7))));

/** Render sample screens with local, ephemeral inputs only. */
export default function AccessPreview({initial}:{initial:"visit"|"register"}){
  const [visit,setVisit]=useState(initial==="visit");
  const [role,setRole]=useState(-1);
  const [step,setStep]=useState(0);
  const [day,setDay]=useState(available[0]);
  const [month,setMonth]=useState(months.indexOf(day.toISOString().slice(0,7)));
  const [time,setTime]=useState("");
  const [values,setValues]=useState<Record<string,string>>({});
  const [error,setError]=useState("");
  const recruiter=role===2;
  const first=new Date(months[month]+"-01T00:00:00Z");
  const length=new Date(Date.UTC(first.getUTCFullYear(),first.getUTCMonth()+1,0)).getUTCDate();
  const selected=label(day,{weekday:"long",day:"numeric",month:"long"});
  const times=day.getUTCDate()%2?["10:00","10:30","11:30","13:00","14:30","15:00"]:["10:00","11:00","12:30","13:30","14:00","15:30"];
  const done=step===3;
  const title=done?"Preview complete":visit?["Book an office visit","Tell us about your visit","Review your request"][step]:step===0?"Choose your account":recruiter?"Register as a recruiter":step===1?"Activate your "+roles[role].name.toLowerCase()+" account":"Set your password";
  function move(n:number){setError("");setStep(n);window.scrollTo(0,0)}
  function reset(v:boolean){setVisit(v);setRole(-1);setValues({});setTime("");move(0)}
  function field(name:string){
    const password=passwords.includes(name);
    const type=password?"password":name==="Email address"?"email":name==="Phone number"?"tel":name==="Visitors"?"number":name.includes("website")?"url":"text";
    return <label key={name}>{name}<input type={type} required={!name.includes("optional")} autoComplete="off" min={type==="number"?1:undefined} value={values[name]??(name==="Visitors"?"1":"")} onChange={e=>setValues({...values,[name]:e.target.value})} placeholder={name==="Activation code"?"Try DEMO-1234":password?"Sample password only":""}/></label>
  }
  function next(){
    if(visit&&step===1&&!values.reason?.trim()){setError("Please tell us why you want to visit.");return}
    if(!visit&&(recruiter||step===2)&&values.Password!==values["Confirm password"]){setError("The passwords must match.");return}
    if(step===2||(!visit&&recruiter)){setValues({});move(3)}else move(step+1)
  }
  return <main className={styles.shell}>
    <nav aria-label="Preview screens"><button aria-pressed={visit} onClick={()=>reset(true)}>Book a visit</button><button aria-pressed={!visit} onClick={()=>reset(false)}>Register</button></nav>
    <div className={styles.panel}>
      <aside>
        <span className={styles.tag}>CRT &nbsp; / &nbsp; {visit?"OFFICE VISITS":"ACCOUNT ACCESS"}</span>
        <h1>{title}</h1>
        <p>{done?"No information was sent. You can explore another screen.":visit?"Choose a time to meet our team. Please wait for CRT to confirm before travelling.":step===0?"Students and project clients need a code from CRT. Recruiters can register directly.":recruiter?"Tell us who you represent and how we can reach you.":"Use the email address you provided to CRT."}</p>
        {visit&&!done&&<div className={styles.info}><span><MapPin/> CRT office, Ibadan</span><span><Clock/> Nigeria time (WAT)</span><span><CalendarDays/> {step?selected+" · "+time:"Monday to Friday"}</span></div>}
        {!visit&&!done&&<div className={styles.info}><span><KeyRound/> New to training?</span><button onClick={()=>reset(true)} type="button">Book an office visit <ArrowRight/></button></div>}
      </aside>
      <section>
        <div className={styles.notice}>UI preview · Use sample details only. Nothing is submitted.</div>
        {step>0&&!done&&<button className={styles.back} onClick={()=>{if(step===1)setValues({});move(step-1)}}><ArrowLeft/> Back</button>}
        {done?<div role="status"><CheckCircle/><h2>{visit?"Request preview finished":"Account preview finished"}</h2><p>{visit?"No visit has been booked.":"No account has been created or activated."}</p><button className={styles.primary} onClick={()=>reset(visit)}>Start again</button></div>:
        !visit&&!step?<><h2>Which account do you need?</h2>{roles.map(({name,description,icon:Icon},i)=><button key={name} className={styles.role} onClick={()=>{setRole(i);move(1)}}><Icon/><span><strong>{name}</strong>{description}</span><ChevronRight/></button>)}</>:
        <form autoComplete="off" onSubmit={e=>{e.preventDefault();next()}}>
          {visit&&<small>STEP {step+1} OF 3</small>}
          {visit&&!step&&<>
            <div className={styles.month}><h2>{label(first,{month:"long",year:"numeric"})}</h2>
            {[ -1,1 ].map(n=><button key={n} type="button" disabled={!months[month+n]} aria-label={n<0?"Previous month":"Next month"} onClick={()=>{const d=available.find(x=>x.toISOString().startsWith(months[month+n]));if(d){setMonth(month+n);setDay(d);setTime("")}}}>{n<0?<ChevronLeft/>:<ChevronRight/>}</button>)}</div>
            <div className={styles.calendar}>{["Mo","Tu","We","Th","Fr","Sa","Su"].map(n=><small key={n}>{n}</small>)}
            {Array.from({length:(first.getUTCDay()+6)%7},(_,i)=><span key={"pad"+i}/>)}
            {Array.from({length},(_,i)=>{const d=available.find(x=>x.toISOString().startsWith(months[month])&&x.getUTCDate()===i+1);return <button type="button" key={i} disabled={!d} aria-pressed={d===day} onClick={()=>{if(d){setDay(d);setTime("")}}}>{i+1}</button>})}</div>
            <p>Sample availability · {selected}</p>
            <div className={styles.times}>{times.map(t=><button key={t} type="button" aria-pressed={time===t} onClick={()=>setTime(t)}>{t}</button>)}</div>
          </>}
          {visit&&step===1&&<><h2>Visit details</h2><div className={styles.fields}>{[...contact,"Visitors","Organisation (optional)"].map(field)}<label>Meeting purpose<select value={values.purpose||purpose[0]} onChange={e=>setValues({...values,purpose:e.target.value})}>{purpose.map(p=><option key={p}>{p}</option>)}</select></label></div>
            <label>Why would you like to visit CRT?<textarea required maxLength={800} rows={3} value={values.reason||""} onChange={e=>setValues({...values,reason:e.target.value})}/></label></>}
          {visit&&step===2&&<><h2>{values.purpose||purpose[0]}</h2><p>{selected} · {time} WAT</p>{[...contact,"Visitors","Organisation (optional)","reason"].map(k=><p key={k}><strong>{k==="reason"?"Reason for visit":k}</strong> {values[k]||(k==="Visitors"?"1":"—")}</p>)}<p>CRT may accept, decline or reschedule your request.</p></>}
          {!visit&&<><h2>{recruiter?"Recruiter details":step===1?"Enter your activation code":"Choose a sample password"}</h2>
            <div className={recruiter?styles.fields:undefined}>{(recruiter?[...contact,...accounts,...passwords]:step===1?["Email address","Activation code"]:passwords).map(field)}</div>
            {!recruiter&&step===1&&<p>In this preview, any sample code opens the next screen.</p>}</>}
          {error&&<p role="alert">{error}</p>}
          <button disabled={visit&&!step&&!time} className={styles.primary}>{step===2||(!visit&&recruiter)?"Finish preview":visit&&step===1?"Review request":"Continue"} <ArrowRight/></button>
        </form>}
      </section>
    </div>
  </main>
}
