import {socialPreview} from "@/lib/share-image";
export const metadata = { title:"Log in | Coast Research Technology", twitter: {card:"summary_large_image" as const,images:[socialPreview("/login")]},
    openGraph:{url:"/login",images:[socialPreview("/login")]},robots:{index:false} };
export default function LoginLayout({children}:{children:React.ReactNode}){return <>{children}</>}
