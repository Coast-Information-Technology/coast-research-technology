import Link from "next/link";
export const metadata = {title:"Password recovery | Coast Research Technology",robots:{index:false}};
export default function Recovery(){
 return <main id="main-content" className="grid min-h-screen place-items-center bg-purple-50 px-6 py-32 text-slate-950">
   <section className="max-w-lg rounded-2xl bg-white p-8 shadow-sm">
     <Link className="font-semibold text-purple-800" href="/">← Coast Research Technology</Link>
     <h1 className="my-6 text-3xl font-semibold">Password recovery</h1>
     <p className="leading-7">Online sign-in and password resets are temporarily paused. If you need help with an account, contact CRT and describe the issue. Keep passwords, activation codes and one-time codes private.</p>
     <div className="mt-7 flex flex-wrap items-center gap-6"><Link className="rounded-lg bg-purple-800 px-5 py-3 font-semibold text-white" href="/contact?inquiry=general#start-conversation">Contact CRT</Link><Link href="/login" className="font-semibold text-purple-800 underline">Back to login</Link></div>
   </section>
 </main>
}
