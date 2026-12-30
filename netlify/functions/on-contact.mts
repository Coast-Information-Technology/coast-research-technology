// netlify/functions/on-contact.mts
// Deliver verified Netlify form submissions to CRT's fixed department inboxes.
import { lookup } from "node:dns/promises";
import { createTransport } from "nodemailer";
import { inbox, contactEmail } from "../../lib/enquiry-routing";

export default {
  async formSubmitted({data}: {data: Record<string,string>}) {
    const category = data.category;
    if (!Object.hasOwn(inbox,category) || data.website || !data.message || !data.name) return;
    const user = process.env.SMTP_USER?.trim();
    const pass = process.env.SMTP_PASS?.replace(/\s/g, "");
    if (!user || !pass) {
      console.warn("Contact forwarding unconfigured. Review submissions in Netlify Forms.");
      return;
    }
    const email = data.email || "";
    const reply = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ? email : undefined;
    try {
      const servername = "smtp.gmail.com";
      const {address} = await lookup(servername, {family:4});
      const transport = createTransport({
        host:address, port:465, secure:true, tls:{servername},
        auth:{user,pass}, connectionTimeout:10000, greetingTimeout:10000,
        socketTimeout:15000, disableFileAccess:true, disableUrlAccess:true
      });
      await transport.sendMail({
        from:{name:"CRT Website",address:user}, to:contactEmail(category), replyTo:reply,
        subject:"CRT website enquiry — "+category,
        text:[data.topic, "Name: "+data.name, "Email: "+email,
          data.profile && "Profile: "+data.profile, data.details, data.message].filter(Boolean).join("\n\n")
      });
    } catch (err) {
      const code = (err as {code?:string})?.code;
      const reason = code && /^[A-Z_]{2,25}$/.test(code) ? code : "SMTP";
      throw new Error("Contact delivery failed ("+reason+"). Check Netlify Forms.");
    }
  }
};
