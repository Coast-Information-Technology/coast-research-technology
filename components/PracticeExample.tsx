"use client";
import {useState} from "react";

const demos:Record<string,[string,string,string,string,string,string]>={
  "software-development":["Two people choose the same seat","Seat A4","Available","Confirm the first booking","Reserved","The second booking must check availability again before it can take payment."],
  "mobile-development":["Saving an order offline","Delivery note","Waiting for a connection","Reconnect the phone","Synced once","A retry should update the same delivery record, even when the network drops again."],
  "data-analytics":["Checking a daily sales report","₦50,000 sold · ₦47,500 collected","Unreconciled","Compare the totals","₦2,500 to investigate","Check pending transfers, reversals and missing entries before reporting a loss."],
  "database-administration":["Checking a restored backup","Source · 840 records","Backup restored","Compare record counts","838 restored · 2 missing","Check the backup time and identify the missing records before returning the database to use."],
  "data-science-ai":["Testing a demand forecast","Prediction · 120 orders","Actual · 108 orders","Measure the error","12 orders above demand","Check results across more days before relying on the forecast for purchasing."],
  "cyber-security":["Reviewing an access alert","New device · 02:10","Sign-in flagged","Review the context","Device unrecognised","Confirm the activity with the account owner and review related events before closing the alert."]
};

export default function PracticeExample({slug}:{slug:string}){
  const [shown,show]=useState(false);
  if(!demos[slug])return null;
  const [title,input,initial,action,result,reason]=demos[slug];
  return <div className="my-6 rounded-2xl border border-purple-200 bg-purple-50 p-5">
    <p className="text-xs font-bold uppercase tracking-widest text-purple-800">Illustrative exercise</p>
    <h3 className="my-3 text-lg font-semibold">{title}</h3>
    <div className="rounded-xl bg-slate-950 p-5 text-white">
      <p className="text-sm text-purple-200">{input}</p>
      <div aria-live="polite" className="my-3"><p className="text-xl font-semibold">{shown?result:initial}</p>
        {shown && <p className="mt-3 text-sm leading-6 text-slate-200">{reason}</p>}
      </div>
      <button type="button" onClick={()=>show(!shown)} className="min-h-11 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-purple-950">{shown?"Reset example":action}</button>
    </div>
  </div>;
}
