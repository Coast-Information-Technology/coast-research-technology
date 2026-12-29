// app/(auth)/register/page.tsx
// Public selection and inactive account screens. No credentials are collected.
import AccountLayout from "@/components/AccountLayout";
import Link from "next/link";
import { ArrowLeft, Briefcase, ChevronRight, GraduationCap, Users } from "lucide-react";

export const metadata = {title:"Register | Coast Research Technology",robots:{index:false}};

const options = [
  {id:"student",name:"Student",icon:GraduationCap,action:"Activate student account",
   description:"I’ve enrolled for training and received a student activation code from CRT."},
  {id:"client",name:"Project client",icon:Briefcase,action:"Activate client account",
   description:"I have a project with CRT and a client activation code."},
  {id:"recruiter",name:"Recruiter",icon:Users,action:"Create recruiter account",
   description:"I want to register my organisation to recruit CRT talent. No code is needed."}
];
const linkStyle="font-semibold text-purple-800 hover:underline";
const recruiterFields=["Full name","Work email address","Phone number","Organisation name","Job title","Organisation website (optional)","Password","Confirm password"];

/** Keep each choice directly accessible while account services are inactive. */
export default function RegisterPage({searchParams}:{searchParams:{type?:string}}){
  const selected=options.find(option=>option.id===searchParams.type);
  const recruiter=selected?.id==="recruiter";
  return <AccountLayout register>
    {selected&&<Link href="/register" className={"mb-6 inline-flex items-center gap-2 text-sm "+linkStyle}>
      <ArrowLeft size={16} aria-hidden="true"/>All account types
    </Link>}
    <h1 className="text-3xl font-semibold tracking-tight">{selected?.action||"Choose your account type"}</h1>
    {!selected?<>
      <p className="mt-3 text-sm leading-6 text-slate-700">Select a role to see what you’ll need. Online activation and registration will be available soon.</p>
      <div className="my-6 grid gap-3">
        {options.map(({id,name,icon:Icon,description})=>
          <Link key={id} href={"/register?type="+id} className="group flex items-center gap-3 rounded-2xl border border-slate-200 p-4 transition hover:border-purple-600 focus-visible:outline-purple-700">
            <span className="rounded-xl bg-purple-50 p-3 text-purple-800"><Icon size={22} aria-hidden="true"/></span>
            <span className="flex-1"><strong className="block text-lg font-semibold">{name}</strong>
              <span className="mt-1 block text-sm leading-5 text-slate-700">{description}</span>
            </span>
            <ChevronRight className="shrink-0 text-purple-800" size={18} aria-hidden="true"/>
          </Link>)}
      </div>
    </>:<>
      <p className="my-4 text-sm leading-6 text-slate-700">{recruiter?
        "Recruiters can register without an activation code. Online registration is coming soon.":
        "You’ll need the email address you gave CRT and your "+(selected.id==="student"?"student":"client")+" activation code. Online activation is coming soon."}</p>
      <fieldset disabled className="mb-5 grid gap-4">
        <legend className="mb-3 text-sm font-semibold">Preview only · These fields are inactive</legend>
        {(recruiter?recruiterFields:["Email address","Activation code"]).map(label=>
          <label className="text-sm font-medium" key={label}>{label}
            <input disabled autoComplete="off" type={label.toLowerCase().includes("password")?"password":"text"} className="mt-1.5 block w-full cursor-not-allowed rounded-lg border border-slate-200 bg-slate-50 p-3"/>
          </label>)}
        <button type="button" disabled className="cursor-not-allowed rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white opacity-60">{recruiter?"Create account":"Verify activation code"}</button>
      </fieldset>
      {selected.id!=="student"&&<Link className={linkStyle} href={recruiter?"/contact?inquiry=talent#start-conversation":"/contact?inquiry=engineering#start-conversation"}>
        {recruiter?"Send a recruitment enquiry":"Ask about your project"} →
      </Link>}
    </>}
    {(!selected||selected.id==="student")&&<p className="text-sm leading-6">Interested in training but haven’t enrolled yet? <Link href="/contact#appointments" className={linkStyle}>Book an office visit →</Link></p>}
    <p className="mt-5 border-t border-slate-200 pt-5 text-sm">Already have an account? <Link href="/login" className={linkStyle}>Log in</Link></p>
  </AccountLayout>
}
