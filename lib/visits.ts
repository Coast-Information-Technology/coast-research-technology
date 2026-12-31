// Office visit preferences in West Africa Time. The office confirms each request.
export const visitsResume = "2027-01-11";
export const closedDates: string[] = [];
const holidays=["01-01","05-01","06-12","10-01","12-25","12-26"];
export function localDay(now:number) {
  return new Date(now+3600000).toISOString().slice(0,10);
}
export function slotOptions(day:string, now:number){
  const midnight=Date.parse(day+"T00:00:00+01:00");
  const weekday=new Date(midnight+3600000).getUTCDay();
  if(day < visitsResume || !Number.isFinite(midnight)||localDay(midnight)!==day||weekday===0||weekday===6||
    holidays.includes(day.slice(5))||closedDates.includes(day))return [];
  return Array.from({length:12},(_,i)=>String(10+Math.floor(i/2))+":"+(i%2?"30":"00"))
    .filter(time=>Date.parse(day+"T"+time+":00+01:00")>now);
}
export function validVisit(day:string,time:string,now=Date.now()){
  return slotOptions(day,now).includes(time);
}
