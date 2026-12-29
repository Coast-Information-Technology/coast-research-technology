// app/(auth)/register/page.tsx
// Review-only account selection and registration journeys.
import AccessPreview from "@/components/AccessPreview";
export const metadata={title:"Register | CRT",robots:{index:false}};
export default function RegisterPage(){return <AccessPreview initial="register"/>}
