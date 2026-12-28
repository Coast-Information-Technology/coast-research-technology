"use client";

import {useState} from "react";
import {people} from "@/lib/talent";

// Mount only inside the authenticated student dashboard when student sessions are available.
export const talentMenuItem = {title:"My talent profile",path:"/dashboard/talent-profile"};

export default function TalentWorkspace(){
  const [index,setIndex]=useState(0);
  const [preview,setPreview]=useState("");
  const example=people[index];
  return <section className="mx-auto max-w-3xl space-y-5 p-6">
    <h1 className="text-3xl font-bold">{talentMenuItem.title}</h1>
    <p>Choose a fictional example to guide your writing. Describe your own work without sharing private data.</p>
    <select aria-label="Example project" value={index} onChange={e=>setIndex(Number(e.target.value))}>
      {people.map((p,i)=><option key={p.id} value={i}>{p.field} · {p.project}</option>)}
    </select>
    <aside className="rounded-xl bg-purple-50 p-5">{example.problem} {example.work}</aside>
    <form className="space-y-4" onSubmit={e=>{
      e.preventDefault();
      const lines:string[]=[];
      new FormData(e.currentTarget).forEach((value,key)=>lines.push(key+": "+value));
      setPreview(lines.join("\n"));
    }}>
      {["Display name","Programme and specialisation","Student or graduate","Role and availability","Skills","Project title","Problem","Personal contribution","Testing and results","Approved public link (optional)"].map(field=>
        <label className="block" key={field}>{field}<textarea className="block w-full rounded-lg border p-3" name={field}/></label>)}
      {["Permission to share the project","Consent to publish the reviewed profile","Consent to display a photo"].map(q=>
        <label className="block" key={q}>{q} <select name={q}><option>No</option><option>Yes</option></select></label>)}
      <button className="rounded-lg bg-purple-800 p-3 text-white">Preview draft</button>
    </form>
    <p>Draft only. Nothing is saved or published.</p>
    <p className="whitespace-pre-wrap">{preview}</p>
  </section>;
}
