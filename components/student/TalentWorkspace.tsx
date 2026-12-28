"use client";
import {useState} from "react";
import {people} from "@/lib/talent";
import {arrangements,availability,type ProfileInput,type OwnProfile} from "@/lib/talent-profile";

const steps=["Personal profile","Technical skills","Project contributions","Profile examples","Availability settings","Publication consent","Profile preview"];
const blank={title:"",problem:"",contribution:"",outcome:"",evidenceUrl:"",permission:false};
const empty:ProfileInput={displayName:"",headline:"",bio:"",preferredRoles:[],skills:[],projects:[blank],certificateCodes:[],workModes:[],availability:"Unavailable",publicationConsent:false,photoConsent:false,introductionConsent:false};
const field="mt-1 block w-full rounded-lg border border-slate-300 p-3 font-normal";
const split=(s:string)=>s.split(",").map(x=>x.trim()).filter(Boolean);

export default function TalentWorkspace({profile,mode}:{profile:OwnProfile|null;mode:"add"|"view"|"update"}){
  const [step,setStep]=useState(mode==="view"?6:0);
  const [data,set]=useState<ProfileInput>(profile?.input||empty);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState("");
  const patch=(values:Partial<ProfileInput>)=>set({...data,...values});
  const [example,select]=useState(0);
  async function save(intent:"draft"|"review"|"withdraw"){
    if(intent==="review"&&(!data.displayName.trim()||!data.headline.trim()||!data.skills.length||!data.preferredRoles.length||!data.workModes.length||!data.publicationConsent||!data.projects.length||data.projects.some(p=>!p.permission||!p.title.trim()||!p.contribution.trim()))){
      setError("Check your name, headline, skills, preferred roles, work arrangement, project titles, contributions and permissions before submitting.");return;
    }
    setBusy(true);
    try{
      const r=await fetch("/api/my-talent-profile",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({intent,revision:profile?.revision||0,input:data})});
      if(!r.ok)throw Error();
      window.location.assign("/dashboard/talent-profile/view");
    }catch{setBusy(false);setError("Your change was not saved. Check your session and try again.");}
  }
  return <section className="space-y-5 text-slate-950">
    <p className="text-sm font-semibold uppercase text-purple-800">{mode==="view"?profile?.visibilityStatus.replaceAll("_"," "):"Step "+(step+1)+" of 7"}</p>
    <h2 className="text-2xl font-bold">{mode==="view"?"View My Talent Profile":steps[step]}</h2>
    {step===0&&<>
      {(["displayName","headline","portfolioUrl","githubUrl","linkedInUrl","photoAssetCode"] as const).map((key,i)=><label className="block" key={key}>{["Public display name","Professional headline","Portfolio URL","GitHub URL","LinkedIn URL","Approved photo reference (optional)"][i]}<input className={field} value={data[key]||""} onChange={e=>patch({[key]:e.target.value})}/></label>)}
      <label className="block">About me<textarea className={field} value={data.bio} onChange={e=>patch({bio:e.target.value})}/></label>
    </>}
    {step===1&&<>(Use commas to separate entries.)
      {(["skills","preferredRoles","certificateCodes"] as const).map((key,i)=><label className="block" key={key}>{["Skills and tools","Preferred roles","CRT certificate references (optional)"][i]}<input className={field} defaultValue={data[key].join(", ")} onChange={e=>patch({[key]:split(e.target.value)})}/></label>)}
    </>}
    {step===2&&<>{data.projects.map((p,i)=>{
      const update=(change:Partial<typeof p>)=>patch({projects:data.projects.map((x,j)=>i===j?{...x,...change}:x)});
      return <fieldset key={i} className="space-y-3 rounded-xl border p-4"><legend>Project {i+1}</legend>
        {(["title","problem","contribution","outcome","evidenceUrl"] as const).map((key,n)=><label className="block" key={key}>{["Project title","Problem","Your contribution","Testing and results","Public evidence URL (optional)"][n]}<textarea className={field} value={p[key]||""} onChange={e=>update({[key]:e.target.value})}/></label>)}
        <label className="block"><input type="checkbox" checked={p.permission} onChange={e=>update({permission:e.target.checked})}/> I have permission to share this work.</label>
        <button onClick={()=>patch({projects:data.projects.filter((_,j)=>j!==i)})}>Remove project</button>
      </fieldset>})}<button onClick={()=>patch({projects:[...data.projects,blank]})}>+ Add another project</button></>}
    {step===3&&<><select aria-label="Profile example" className={field} value={example} onChange={e=>select(Number(e.target.value))}>{people.map((p,i)=><option key={p.id} value={i}>{p.role}</option>)}</select>
      <p>{people[example].skills}</p><strong>{people[example].project}</strong><p>{people[example].problem} {people[example].work}</p><p>Use this example as a guide. Describe only work you contributed to.</p></>}
    {step===4&&<><label className="block">Availability<select className={field} value={data.availability} onChange={e=>patch({availability:e.target.value as ProfileInput["availability"]})}>{availability.map(a=><option key={a}>{a}</option>)}</select></label>
      <label className="block">Available from<input type="date" className={field} value={data.availableFrom||""} onChange={e=>patch({availableFrom:e.target.value})}/></label>
      <p>Choose all work arrangements you accept.</p>{arrangements.map(m=><label className="block" key={m}><input type="checkbox" checked={data.workModes.includes(m)} onChange={e=>patch({workModes:e.target.checked?[...data.workModes,m]:data.workModes.filter(x=>x!==m)})}/> {m}</label>)}</>}
    {step===5&&<>(You can keep your profile private.)
      {(["publicationConsent","photoConsent","introductionConsent"] as const).map((key,i)=><label className="block" key={key}><input type="checkbox" checked={data[key]} onChange={e=>patch({[key]:e.target.checked})}/> {["CRT may publish my reviewed profile and approved work.","CRT may include my approved photo.","CRT may contact me about recruitment opportunities."][i]}</label>)}</>}
    {step===6&&<article className="space-y-3 rounded-xl bg-purple-50 p-6">
      <h3 className="text-xl font-bold">{data.displayName} · {data.headline}</h3><p>{data.bio}</p><p>{data.skills.join(" · ")}</p><p>{data.preferredRoles.join(", ")}</p>
      <p>{data.availability} {data.availableFrom} · {data.workModes.join(" / ")}</p>
      {[data.portfolioUrl,data.githubUrl,data.linkedInUrl].map((url,i)=>url&&<p key={i}>{url}</p>)}
      {data.projects.filter(p=>p.permission).map((p,i)=><div key={i}><strong>{p.title}</strong><p>{p.problem} {p.contribution} {p.outcome}</p><p>{p.evidenceUrl}</p></div>)}
      <p>Publication {data.publicationConsent?"permitted after review":"disabled"} · Photo {data.photoConsent?"permitted":"private"} · Introductions {data.introductionConsent?"enabled":"disabled"}</p>
    </article>}
    {error&&<p role="alert">{error}</p>}
    <fieldset disabled={busy} className="flex flex-wrap gap-4 font-semibold text-purple-800">
      {mode!=="view"?<>
        {step>0&&<button onClick={()=>setStep(step-1)}>Back</button>}
        <button onClick={()=>save("draft")}>Save privately</button>
        {step<6?<button onClick={()=>setStep(step+1)}>Continue →</button>:<button onClick={()=>save("review")}>Submit for CRT review</button>}
      </>:profile?.input.publicationConsent&&<button onClick={()=>save("withdraw")}>Withdraw publication consent</button>}
    </fieldset>
  </section>;
}
