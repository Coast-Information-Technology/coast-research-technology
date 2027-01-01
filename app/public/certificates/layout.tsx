import {sectionPreview} from "@/lib/share-image";

export const metadata = sectionPreview("/public/certificates");

export default function Layout({children}:{children:React.ReactNode}) {
  return <>{children}</>;
}
