import {NextRequest,NextResponse} from "next/server";

export async function POST(req:NextRequest){
  const token=req.cookies.get("crt_access_token")?.value;
  const api=process.env.CRT_STUDENT_API;
  if(!api?.startsWith("https://")||!token)return new Response(null,{status:401});
  if(req.headers.get("origin")!==req.nextUrl.origin||req.headers.get("content-type")!=="application/json")return new Response(null,{status:403});
  const body=await req.text();
  if(body.length>64000)return new Response(null,{status:413});
  const res=await fetch(api+"/me/talent-profile",{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json"},body,cache:"no-store",redirect:"error"});
  return NextResponse.json({ok:res.ok},{status:res.ok?200:res.status});
}
