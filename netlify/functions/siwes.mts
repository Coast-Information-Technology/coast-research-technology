import { lookup } from "node:dns/promises";
import { createTransport } from "nodemailer";
import { contactEmail } from "../../lib/enquiry-routing";
import { academicLevels, programmeOptions } from "../../lib/academy-options";

export const config = {
  rateLimit: { windowSize: 60, windowLimit: 5, aggregateBy: ["ip"] }
};

const emailLabels:Record<string,string>={
  Institution:"Institution and course",
  "Current level":"Current academic level",
  "Preferred programme":"Preferred CRT programme"
};
const required = ["Your name","Email address","Institution","Current level",
  "Placement duration","Proposed start date","Preferred programme","Personal laptop requirement acknowledged"];
const fields = [...required,"Phone (optional)","Organisation (optional)"];

export default async function handler(request: Request) {
  const reject = (status:number) => Response.json({accepted:false},{status});
  if(request.method!=="POST") return reject(405);
  if(request.headers.get("sec-fetch-site")==="cross-site") return reject(403);
  if(request.headers.get("content-type")?.split(";")[0]!=="application/json") return reject(415);
  if(Number(request.headers.get("content-length"))>12000) return reject(413);
  const data = await request.json().catch(()=>null);
  if(!data || typeof data!=="object" || data.website || data.consent!=="on") return reject(400);
  const get=(key:string):string=>typeof data[key]==="string"?data[key].trim():"";
  const email=get("Email address");
  const message=get("Message");
  if(required.some(k=>!get(k)) || fields.some(k=>get(k).length>100 || /[\r\n]/.test(get(k)))
    || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)
    || !message || message.length>800
    || !programmeOptions.some(p=>p.value===get("Preferred programme"))
    || !academicLevels.includes(get("Current level"))
    || get("Personal laptop requirement acknowledged")!=="Yes") return reject(400);

  const user=process.env.SMTP_USER?.trim();
  const pass=process.env.SMTP_PASS?.replace(/\s/g,"");
  if(!user || !pass) return reject(503);
  try {
    const servername="smtp.gmail.com";
    const {address}=await lookup(servername,{family:4});
    const transport=createTransport({
      host:address,port:465,secure:true,tls:{servername},auth:{user,pass},
      connectionTimeout:10000,greetingTimeout:10000,socketTimeout:15000,
      disableFileAccess:true,disableUrlAccess:true
    });
    const to=contactEmail("siwes");
    const result=await transport.sendMail({
      from:{name:"CRT Website",address:user},to,replyTo:email,
      subject:"CRT website enquiry — IT/SIWES",
      text:["IT / SIWES placement enquiry",...fields.filter(k=>get(k)).map(k=>(emailLabels[k]||k)+": "+get(k)),
        "Consent to contact: Yes","",message].join("\n")
    });
    if(!result.accepted.includes(to)) return reject(502);
    return Response.json({accepted:true});
  } catch(error) {
    const code=(error as {code?:string}).code;
    console.error("SIWES delivery failed",code && /^[A-Z_]{2,25}$/.test(code)?code:"SMTP");
    return reject(502);
  }
}
