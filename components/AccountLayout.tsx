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
            <Image src="/logoCoast.png" alt="" height={36} width={36}/>
            <span>Coast Research<br/>Technology</span>
          </Link>
          <div className="ml-auto"><ThemeSwitch/></div>
        </div>
        <div className="mx-auto my-auto w-full max-w-md py-8">{children}</div>
        <p className="text-center text-xs text-slate-600 lg:hidden">{copyright}</p>
      </section>
      <aside className={"hidden flex-col justify-between gap-12 rounded-[32px] bg-cover bg-right-bottom p-12 text-white lg:flex xl:p-16 "+(register?"lg:order-first m-5 mr-0":"m-5 ml-0")}
        style={{backgroundImage:"linear-gradient(155deg,rgba(36,9,53,.72),rgba(37,9,51,.88)),url('/library2.jpg')"}}>
        <Link href="/" className="flex w-fit items-center gap-2 font-medium hover:underline"><ArrowLeft size={18}/>Go to Home</Link>
        <div>
          <div className="flex items-center gap-3 text-3xl font-semibold leading-tight">
            <Image src="/logoCoast.png" alt="" width={96} height={96} priority/>
            <span>Coast<br/>Research<br/>Technology</span>
          </div>
          <p className="mt-9 max-w-md text-lg leading-8">We build software that helps businesses run their daily operations. Through hands-on training, we teach people to design, build and maintain systems of their own.</p>
        </div>
        <p className="text-sm text-purple-100">{copyright}</p>
      </aside>
    </main>
  );
}
