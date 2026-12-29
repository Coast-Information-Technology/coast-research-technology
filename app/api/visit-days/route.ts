// app/api/visit-days/route.ts
// Offer office visits in West Africa Time. CRT confirms requests manually.
import { NextResponse } from "next/server";
export const dynamic = "force-dynamic";

/** Return the next four weeks, omitting closed days and unavailable start times. */
export function GET() {
  // Comma-separated YYYY-MM-DD or YYYY-MM-DDTHH:mm entries in local office time.
  const closed = new Set((process.env.CRT_VISIT_BLOCKS || "").split(",").map(x=>x.trim()));
  const today = new Date(Date.now()+3600000);
  const days: Record<string,string[]> = {};
  for (let offset=1; offset<=28; offset++) {
    const day = new Date(today.getTime()+offset*86400000);
    const date = day.toISOString().slice(0,10);
    if ([0,6].includes(day.getUTCDay()) || closed.has(date)) continue;
    const starts = Array.from({length:12}, (_,i)=>String(10+Math.floor(i/2))+(i%2?":30":":00"));
    const open = starts.filter(time=>!closed.has(date+"T"+time));
    if (open.length) days[date]=open;
  }
  return NextResponse.json(days,{headers:{"Cache-Control":"no-store"}});
}
