import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ThemeSwitch from "./ThemeSwitch";

export default function AccountLayout({children,register=false}:{children:React.ReactNode;register?:boolean}){
  const copyright = <>© {new Date().getFullYear()} Coast Research Technology. All rights reserved.</>;
  return (
    <main id="main-content" className="grid min-h-screen bg-white text-slate-950 lg:grid-cols-2">
      <section className="flex min-w-0 flex-col px-6 py-5 sm:px-12">
        <div className="flex items-center justify-between gap-3">
          <Link className="flex items-center gap-2 text-sm font-bold lg:hidden" href="/">
            <Image className="crt-mark" src="/logoCoast.png" alt="" height={36} width={36}/>
            <span>Coast Research<br/>Technology</span>
          </Link>
          <Link className="hidden items-center gap-2 text-sm font-medium text-purple-800 hover:underline lg:flex" href="/"><ArrowLeft size={17}/>Go to Home</Link>
          <div className="ml-auto"><ThemeSwitch/></div>
        </div>
        <div className="mx-auto my-auto w-full max-w-md py-8">{children}</div>
        <p className="text-center text-xs text-slate-600">{copyright}</p>
      </section>
      <aside className={"hidden flex-col justify-center gap-12 rounded-[32px] bg-cover bg-right-bottom p-12 text-white lg:flex xl:p-16 "+(register?"lg:order-first m-5 mr-0":"m-5 ml-0")}
        style={{backgroundImage:"linear-gradient(155deg,rgba(36,9,53,.72),rgba(37,9,51,.88)),url('/library2.jpg')"}}>
        <div className="flex flex-col items-center text-center">
          <Link href="/" aria-label="Coast Research Technology home" className="flex items-center gap-5 rounded-2xl text-left text-3xl font-bold leading-tight xl:text-4xl">
            <span className="rounded-3xl border border-white/50 bg-white/10 p-3">
              <Image src="/logoCoast.png" alt="" className="crt-mark-white" width={120} height={120} priority/>
            </span>
            <span>Coast<br/>Research<br/>Technology</span>
          </Link>
          <p className="mt-9 text-2xl font-medium leading-snug tracking-tight xl:text-3xl">
            Systems Built.<br/><span className="text-purple-200">Capability Developed.</span>
          </p>
        </div>
      </aside>
    </main>
  );
}
