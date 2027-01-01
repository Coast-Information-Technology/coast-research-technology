import {sectionPreview} from "@/lib/share-image";

export const metadata = sectionPreview("/training/courses");

export default function Layout({children}:{children:React.ReactNode}) {
  return <>{children}</>;
}
