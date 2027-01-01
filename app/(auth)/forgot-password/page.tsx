import {socialPreview} from "@/lib/share-image";
import RecoveryForm from "./RecoveryForm";
import Link from "next/link";
export const metadata = {title:"Password recovery | Coast Research Technology",twitter: {card:"summary_large_image" as const,images:[socialPreview("/forgot-password")]},
    openGraph:{url:"/forgot-password",images:[socialPreview("/forgot-password")]},robots:{index:false}};
export default function Recovery(){
 return <main id="main-content" className="grid min-h-screen place-items-center bg-purple-50 px-6 py-32 text-slate-950">
   <section className="max-w-lg rounded-2xl bg-white p-8 shadow-sm">
     <Link className="font-semibold text-purple-800" href="/">← Coast Research Technology</Link>
     <h1 className="my-6 text-3xl font-semibold">Password recovery</h1>
     <RecoveryForm />
     <Link href="/login" className="mt-6 inline-block font-semibold text-purple-800 underline">Back to login</Link>
   </section>
 </main>
}
