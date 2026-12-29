// netlify/functions/on-contact.mts
// Forward verified CRT enquiries only after the site owner enables a sender.
import { inbox, contactEmail } from "../../lib/enquiry-routing";

export default {
  async formSubmitted({data}: {data: Record<string,string>}) {
    const category = data.category;
    if (!Object.hasOwn(inbox,category) || data.website || !data.message || !data.name) return;
    const key = process.env.CRT_RESEND_API_KEY;
    const from = process.env.CRT_CONTACT_FROM;
    if (!key || !from) {
      console.warn("Contact forwarding unconfigured. Review submissions in Netlify Forms.");
      return;
    }
    const email = data.email || "";
    const reply = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email) ? email : undefined;
    const body = {
      from, to:[contactEmail(category)], reply_to:reply,
      subject:"CRT website enquiry — "+category,
      text:[data.topic, "Name: "+data.name, "Email: "+email,
        data.profile && "Profile: "+data.profile, data.details, data.message].filter(Boolean).join("\n\n")
    };
    const response = await fetch("https://api.resend.com/emails", {
      method:"POST", headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},
      body:JSON.stringify(body), signal:AbortSignal.timeout(8000)
    });
    if (!response.ok) throw new Error("Contact delivery failed ("+response.status+"). Check Netlify Forms.");
  }
};
