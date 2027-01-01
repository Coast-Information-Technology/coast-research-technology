import {sectionPreview} from "@/lib/share-image";

export const metadata = sectionPreview("/public/students");

export default function Layout({children}:{children:React.ReactNode}) {
  return <>{children}</>;
}
