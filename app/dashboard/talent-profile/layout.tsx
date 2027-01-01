import {sectionPreview} from "@/lib/share-image";

export const metadata = sectionPreview("/dashboard/talent-profile");

export default function Layout({children}:{children:React.ReactNode}) {
  return <>{children}</>;
}
