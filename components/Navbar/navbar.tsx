"use client";

import { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, User, ArrowRight, Compass, GraduationCap } from "lucide-react";
import { disableNavWithFooter, matchPath } from "@/utils/disableNavWithFooter";

import {services,servicePath,projectEnquiry} from "@/lib/engineering";
import {diplomas,acceleratorList} from "@/lib/training-links";
import {ServiceIcon} from "@/components/EngineeringUI";
import ThemeSwitch from "@/components/ThemeSwitch";
import css from "./navigation.module.css";

const engineering=services.map(s=>[servicePath(s.slug),s.title,s.slug]);
const courses=(list:string[][])=>list.map(([slug,title])=>["/training/"+slug,title]);
type LinkGroup = {heading:string;links:string[][]};
const menus:Record<string,(LinkGroup & {secondary?:LinkGroup})[]>={
 Engineering:[
  {heading:"Applications & platforms",links:[...engineering.slice(0,6),["/systems-engineering","All engineering services →"]]},
  {heading:"Data, infrastructure & integration",links:[...engineering.slice(6),["/projects","View projects →"]]}],
 Training:[
  {heading:"Professional programmes · 7 months",links:courses(diplomas)},
  {heading:"Accelerator programmes · 3 months",
   links:acceleratorList.map(a=>["/training/accelerators/"+a.slug,a.title]),
   secondary:{heading:"Training information",links:[
     ["/training#programmes","Compare professional programmes"],
     ["/training#accelerators","Compare tracks & entry requirements"],
     ["/training#it-siwes","IT & SIWES"],
     ["/training#admissions-heading","Admissions"],
     ["/training#faqs","Training FAQs"],
     ["/training","Explore all training →"]
   ]}
  }],
 About:[{heading:"",links:[["/about","About CRT"],["/about#philosophy","Our philosophy"],["/systems-engineering#approach","How we work"],["/contact?inquiry=partnership#start-conversation","Partnerships"],["/contact","Contact CRT"],["/contact#appointments","Appointments"],["/contact#location","Visit CRT"]]}],
 Account:[{heading:"",links:[["/login","Log in"],["/register","Create an account"]]}]
};
const paths:Record<string,string>={Home:"/",Engineering:"/systems-engineering",Projects:"/projects",Training:"/training",Talent:"/talent",Verify:"/verification",About:"/about","Contact CRT":"/contact"};
export function Navbar(){
 const pathname=usePathname();
 const [panel,setPanel]=useState("");
 const [mobile,setMobile]=useState(false);
 const timer=useRef<number>();
 const root=useRef<HTMLElement>(null);
 const toggle=useRef<HTMLButtonElement>(null);
 const cancel=()=>window.clearTimeout(timer.current);
 const close=()=>{cancel();setPanel("");setMobile(false)};
 const hover=(name:string)=>{
   cancel();
   if(window.matchMedia("(min-width:1024px) and (hover:hover)").matches)
     timer.current=window.setTimeout(()=>setPanel(name),name?180:250);
 };
 useEffect(()=>{close();return cancel},[pathname]);
 useEffect(()=>{
   const media=window.matchMedia("(min-width:1024px)");
   const outside=(e:Event)=>{if(!root.current?.contains(e.target as Node))close()};
   const escape=(e:KeyboardEvent)=>{
    if(e.key!=="Escape")return;
    if(panel){cancel();document.getElementById("nav-"+panel)?.focus();setPanel("")}
    else if(mobile){close();toggle.current?.focus()}
   };
   media.addEventListener("change",close);
   document.addEventListener("keydown",escape);
   document.addEventListener("focusin",outside);
   document.addEventListener("pointerdown",outside);
   return ()=>{media.removeEventListener("change",close);document.removeEventListener("keydown",escape);document.removeEventListener("focusin",outside);document.removeEventListener("pointerdown",outside)};
 },[panel,mobile]);
 if(pathname&&matchPath(pathname,disableNavWithFooter))return null;
 const active=(url:string)=>pathname===url||(url!=="/"&&pathname?.startsWith(url+"/"));
 return <>
 {(mobile||panel)&&<div aria-hidden className="fixed inset-0 z-40 bg-slate-950/20" onClick={close}/>}
 <header ref={root} className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white shadow-sm" onMouseLeave={()=>hover("")}>
 <a href="#main-content" onClick={close} className="sr-only focus:not-sr-only">Skip to main content</a>
 <nav className={css.bar} aria-label="Primary navigation">
 <Link href="/" onClick={close} onMouseEnter={()=>hover("")} aria-label="Coast Research Technology home" className={css.brand}>
 <Image className="crt-mark" src="/logoCoast.png" alt="" width={44} height={44} priority/><span>COAST RESEARCH<br/>TECHNOLOGY</span></Link>
 <button className={css.mobile} ref={toggle} aria-label={mobile?"Close menu":"Open menu"} aria-expanded={mobile} aria-controls="main-menu" onClick={()=>{setPanel("");setMobile(!mobile)}}>{mobile?<X/>:<Menu/>}</button>
 <div className={css.items} data-show={mobile} id="main-menu">
 {["Home","Engineering","Projects","Training","Talent","Verify","About","Contact CRT","Account"].map(name=>{
 const groups=menus[name],url=paths[name],expanded=panel===name,wide=groups?.length===2,tech=name==="Engineering";
 if(!groups)return <Link key={name} href={url} aria-current={pathname===url?"page":undefined} data-active={active(url)} onMouseEnter={()=>hover("")} onClick={close} className={url==="/"||url==="/contact"?css.mobile:css.simple}>{name}</Link>;
 return <div key={name} className={wide?css.wide:css.small} onMouseEnter={()=>hover(name)}>
 <button id={"nav-"+name} aria-expanded={expanded} data-active={active(url)} aria-controls={"menu-"+name} className={name==="Account"?css.account:css.simple} onClick={()=>{cancel();setPanel(expanded?"":name)}}>
 {name==="Account"&&<User size={16}/>}{name}<ChevronDown size={14} className={expanded?"rotate-180":""}/></button>
 <div id={"menu-"+name} className={css.dropdown} hidden={!expanded} onMouseEnter={cancel}>
 {groups.map(group=><div key={group.heading}>
 {group.heading&&<p>{group.heading}</p>}
 {group.links.map(([href,label,slug])=><Link key={href} href={href} onClick={close} aria-current={pathname===href?"page":undefined}>{slug?<ServiceIcon slug={slug}/>:href.startsWith("/training/")?<GraduationCap size={19} className="text-purple-700"/>:null}{label}</Link>)}
 {group.secondary&&<div className={css.secondary} role="group" aria-label={group.secondary.heading}>
   <p>{group.secondary.heading}</p>
   {group.secondary.links.map(([href,label])=><Link key={href} href={href} onClick={close} aria-current={pathname===href?"page":undefined}>{label}</Link>)}
 </div>}
 </div>)}
 {wide&&<aside className={tech?undefined:css.pathfinder}>
 {tech?<small>Featured project</small>:<small><Compass size={24} aria-hidden="true"/>CRT PathFinder</small>}
 <strong>{tech?"Asancha":"Which programme fits your goals?"}</strong>
 <span>{tech?"AI-powered property sourcing. Transparent, intelligent review.":"Answer a few questions about your interests and goals. A CRT adviser will email you programme recommendations and explain why they may suit you."}</span>
 <Link href={tech?"/projects/asancha":"/training/pathfinder"} onClick={close}>{tech?"Explore Asancha":"Find your path"} <ArrowRight size={16}/></Link></aside>}
 </div></div>
 })}
 <Link href={projectEnquiry} className={css.action} onMouseEnter={()=>hover("")} onClick={close}>Discuss a Project <ArrowRight size={16}/></Link>
 </div><ThemeSwitch/></nav></header></>
}
