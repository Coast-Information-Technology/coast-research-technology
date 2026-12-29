// Temporary production SMTP connectivity check. Never sends mail.
import {createHash} from 'node:crypto';
import {lookup} from 'node:dns/promises';
import {createTransport} from 'nodemailer';
export default async function(request: Request) {
  if(createHash('sha256').update(request.headers.get('x-crt-check')||'').digest('hex')!=='7874d4f1a0da9643074e82bc6a6194149b5b97c7f5aee044d0ebeb36907fc89d') return new Response(null,{status:404});
  const reply=(status:string)=>Response.json({status},{headers:{'Cache-Control':'private, no-store'}});
  const user=process.env.SMTP_USER?.trim(), pass=process.env.SMTP_PASS?.replace(/\s/g,'');
  if(!user||!pass)return reply('missing');
  try{
      const servername = "smtp.gmail.com";
      const {address} = await lookup(servername, {family:4});
      const transport = createTransport({
        host:address, port:465, secure:true, tls:{servername},
        auth:{user,pass}, connectionTimeout:10000, greetingTimeout:10000,
        socketTimeout:15000, disableFileAccess:true, disableUrlAccess:true
      });

    await transport.verify();
    return reply('verified');
  }catch(e){const code=(e as {code?:string}).code;return reply(['EAUTH','ETIMEDOUT','ECONNECTION','ESOCKET','EDNS'].includes(code||'')?String(code):'failed')}
}