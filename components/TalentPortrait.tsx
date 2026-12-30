import type {Person} from "@/lib/talent";

export function Availability({status}:{status:string}) {
  if(!status)return null;
  const job=status==='Open to employment', free=status==="Available", busy=status==="Unavailable";
  return <span className={"inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold "+(free?"bg-emerald-50 text-emerald-900":job?"bg-blue-50 text-blue-800":busy?"bg-slate-100 text-slate-700":"bg-amber-50 text-amber-900")}>
    <span aria-hidden="true" className={free?"text-emerald-600":job?"text-blue-700":busy?"text-slate-600":"text-amber-700"}>{free?"●":job?"▣":busy?"⊘":"◆"}</span>{status}
  </span>;
}

export function Portrait({person,size=80}:{person:Person;size?:number}) {
  const i=person.portrait;
  if(i===null)return <span aria-hidden="true" style={{width:size,height:size,fontSize:size*0.33}} className="inline-flex shrink-0 items-center justify-center rounded-full bg-purple-100 font-bold tracking-tight text-purple-900">{person.name.split(" ").map(part=>part[0]).join("")}</span>;
  const bg=["#ded3ff","#fce4d9","#c3ece9","#f8d5e3","#dee8ff","#fbe3bf","#e2dafe","#c9e9ce"][i];
  const skin=["#88452f","#aa6246","#6d3829","#b46a45","#78402c","#945039","#703927","#a05738"][i];
  const shirt=["#54329b","#007165","#354489","#833552","#69339e","#285974","#873f26","#2c4487"][i];
  const scarf=i===1||i===4;
  return <svg width={size} height={size} className="shrink-0 rounded-full" viewBox="0 0 100 100" role="img" aria-label={"Illustration of "+person.name}>
    <path fill={bg} d="M0 0h100v100H0z"/>
    <path fill="#24191f" d="M25 44Q19 11 50 10T75 44L70 58H30Z"/>
    {[0,3,7].includes(i)&&Array.from({length:11},(_,j)=><circle key={j} cx={50+24*Math.cos(j*.4-.4)} cy={38-22*Math.sin(j*.4-.4)} r={i===3?14:9} fill="#261920"/>)}
    {i===7&&<circle cx="64" cy="13" r="14" fill="#261920"/>}
    <path fill={shirt} d="M7 104Q11 75 50 74T93 104"/>
    <path fill={skin} d="M40 57H60V76Q50 91 40 76Z"/>
    <path fill="#341e1d" opacity=".28" d="M40 59H60V71L40 76Z"/>
    {scarf&&<path fill={shirt} d="M12 87Q22 67 22 38C22 -4 78 -4 78 38Q78 65 88 87L50 98Z"/>}
    <g fill={skin}><ellipse cx="50" cy="44" rx="21" ry="25"/>{!scarf&&<><circle cx="30" cy="46" r="5"/><circle cx="70" cy="46" r="5"/></>}</g>
    <path fill={scarf?shirt:"#24191f"} d={i%2?"M27 43Q32 34 42 26Q52 34 73 38L71 18L36 12L26 25Z":"M28 43L35 29Q50 32 65 29L72 42L70 19L47 13L29 22Z"}/>
    <g fill="none" strokeLinecap="round" stroke="#301c21" strokeWidth="2"><path d="M36 40q4 -3 9 -1M55 39q4 -2 9 1M50 46l-2 6h4"/>
    {(i===0||i===5||i===6)&&<><circle cx="40" cy="45" r="8"/><circle cx="60" cy="45" r="8"/><path d="M48 44h4"/></>}</g>
    <circle cx="40" cy="45" r="2"/><circle cx="60" cy="45" r="2"/>
    <path fill="white" d="M42 56Q50 59 58 56Q50 65 42 56"/>
    {!scarf&&<path fill="none" stroke="white" strokeWidth="2" d="M36 77Q50 94 64 77"/>}
  </svg>;
}
