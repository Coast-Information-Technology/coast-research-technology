import type {Person} from "@/lib/talent";

export function Availability({status}:{status:string}) {
  if(!status)return null;
  const job=status==='Open to employment', free=status==="Available", busy=status==="Unavailable";
  return <span className={"inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold "+(free?"bg-emerald-50 text-emerald-900":job?"bg-blue-50 text-blue-800":busy?"bg-slate-100 text-slate-700":"bg-amber-50 text-amber-900")}>
    <span aria-hidden="true" className={free?"text-emerald-600":job?"text-blue-700":busy?"text-slate-600":"text-amber-700"}>{free?"●":job?"▣":busy?"⊘":"◆"}</span>{status}
  </span>;
}

export function Portrait({person,size=80}:{person:Person;size?:number}) {
  return <span aria-hidden="true" style={{width:size,height:size,fontSize:size*0.33}} className="inline-flex shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold tracking-tight text-purple-900">{person.name.split(" ").map(part=>part[0]).join("")}</span>;
}
