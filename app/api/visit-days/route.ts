// app/api/visit-days/route.ts
// Publish staff-selected WAT slots and review appointment requests in MongoDB.
import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";
import { randomUUID,timingSafeEqual } from "node:crypto";
export const dynamic="force-dynamic";
let connection:Promise<MongoClient>|undefined;

/** Reuse a connection to the designated bookings database. */
async function database(){
  const uri=process.env.CRT_BOOKING_MONGODB_URI;
  if(!uri) throw Error();
  connection??=new MongoClient(uri,{maxPoolSize:5,serverSelectionTimeoutMS:5000}).connect().catch(e=>{connection=undefined;throw e});
  const client=await connection;
  const db=client.db();
  return {client,slots:db.collection<{_id:string;open:boolean;owner?:string;revision?:number}>("visitSlots"),
    visits:db.collection<{_id:string;slot:string;status:string;created:Date;name:string;email:string;phone:string;reason:string;purpose:string;attendees:number;organisation:string;updated?:Date;original:string}>("visitRequests")};
}

/** Limit publication and review to the next four weeks of office hours. */
function windowSlots(){
  const slots:string[]=[];
  const now=Date.now()+3600000;
  for(let i=1;i<=28;i++){
    const day=new Date(now+i*86400000);
    if([0,6].includes(day.getUTCDay()))continue;
    for(let h=10;h<16;h++)for(const m of ["00","30"])slots.push(day.toISOString().slice(0,10)+"T"+h+":"+m);
  }
  return slots;
}
const reply=(data:unknown,status=200)=>NextResponse.json(data,{status,headers:{"Cache-Control":"private, no-store"}});
const error=(status:number)=>reply({error:true},status);
class Conflict extends Error {}

/** Expose only dates and times to visitors. */
export async function GET(){
  try{
    const {slots}=await database();
    const days:Record<string,string[]>={};
    for(const {_id} of await slots.find({_id:{$in:windowSlots()},open:true,owner:{$exists:false}}).sort({_id:1}).toArray()){
      const [date,time]=_id.split("T");
      (days[date]??=[]).push(time);
    }
    return reply(days);
  }catch{return error(503)}
}

/** Validate public requests and require a server-configured staff key for every other operation. */
export async function POST(req:Request){
  if(req.headers.get("content-type")!=="application/json")return error(415);
  try{
    const raw=await req.text();
    if(raw.length>6000)return error(413);
    const data=JSON.parse(raw);
    const field=(key:string)=>typeof data?.[key]==="string"?data[key].trim():"";
    const action=field("action"),slot=field("slot"),id=field("id");
    if(action!=="request"){
      const key=process.env.CRT_BOOKING_STAFF_KEY||"";
      const given=Buffer.from(req.headers.get("authorization")||"");
      const expected=Buffer.from("Bearer "+key);
      if(key.length<32||given.length!==expected.length||!timingSafeEqual(given,expected))return error(403);
    }
    const possible=windowSlots();
    const {client,slots,visits}=await database();
    if(action==="list"){
      const open=(await slots.find({_id:{$in:possible},open:true,owner:{$exists:false}}).toArray()).map(s=>s._id);
      const taken=(await slots.find({_id:{$in:possible},owner:{$exists:true}}).toArray()).map(s=>s._id);
      const requests=await visits.find({$or:[{status:"Pending"},{slot:{$gte:new Date(Date.now()+3600000).toISOString().slice(0,10)}}]}).sort({created:-1}).toArray();
      return reply({possible,open,taken,requests});
    }
    if(action==="open"||action==="close"){
      if(!possible.includes(slot))return error(400);
      await slots.updateOne({_id:slot,owner:{$exists:false}},{$set:{open:action==="open"}},{upsert:true});
      return reply({ok:true});
    }
    if(action==="request"){
      const name=field("name"),phone=field("phone"),email=field("email"),reason=field("reason"),purpose=field("purpose"),organisation=field("organisation"),attendees=Number(field("attendees"));
      if(!possible.includes(slot)||!name||!purpose||!reason||reason.length>800||field("website")||field("consent")!=="on"||
        !/^\S+@\S+\.\S+$/.test(email)||!/^\+?[\d ()-]{7,25}$/.test(phone)||phone.replace(/\D/g,"").length<7||!Number.isSafeInteger(attendees)||attendees<1)return error(400);
      const ref=randomUUID();
      await client.withSession(session=>session.withTransaction(async()=>{
        const check=await slots.updateOne({_id:slot,open:true,owner:{$exists:false}},{$inc:{revision:1}},{session});
        if(!check.matchedCount)throw new Conflict();
        await visits.insertOne({_id:ref,slot,original:slot,status:"Pending",created:new Date(),name,email,phone,reason,purpose,organisation,attendees},{session});
      }));
      return reply({ref},201);
    }
    if(!id||!["Accept","Decline","Reschedule"].includes(action))return error(400);
    await client.withSession(session=>session.withTransaction(async()=>{
      const visit=await visits.findOne({_id:id},{session});
      if(!visit||visit.status!==field("status")||visit.slot!==field("previous")||visit.status==="Declined"||
        (visit.status!=="Pending"&&action!=="Reschedule"))throw new Conflict();
      const target=action==="Reschedule"?slot:visit.slot;
      if(action!=="Decline"){
        if(!possible.includes(target)||(action==="Reschedule"&&target===visit.slot))throw new Conflict();
        const lock=await slots.updateOne({_id:target,open:true,owner:{$exists:false}},{$set:{owner:id}},{session});
        if(!lock.matchedCount)throw new Conflict();
        if(visit.status!=="Pending")await slots.updateOne({_id:visit.slot,owner:id},{$unset:{owner:""}},{session});
      }
      const status=action==="Accept"?"Accepted":action==="Decline"?"Declined":"Rescheduled";
      await visits.updateOne({_id:id},{$set:{slot:target,status,updated:new Date()}},{session});
    }));
    return reply({ok:true});
  }catch(e){
    if(e instanceof Conflict||(e as {code?:number}).code===11000)return error(409);
    return error(e instanceof SyntaxError?400:503);
  }
}
