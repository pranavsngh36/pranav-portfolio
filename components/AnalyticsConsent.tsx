"use client";
import {useEffect,useRef,useState} from "react";
import {usePathname} from "next/navigation";
export function AnalyticsConsent(){
 const [enabled,setEnabled]=useState(false),[choice,setChoice]=useState<"yes"|"no"|null>(null),[ready,setReady]=useState(false),[open,setOpen]=useState(false);
 const path=usePathname(),last=useRef("");
 useEffect(()=>{try{const stored=localStorage.getItem("ps-analytics");if(stored==="yes"||stored==="no")setChoice(stored);}catch{}setReady(true);const c=new AbortController();fetch("/api/analytics/config/",{signal:c.signal}).then(r=>r.json()).then(d=>setEnabled(d.enabled===true)).catch(()=>{});return()=>c.abort();},[]);
 useEffect(()=>{if(!ready||!enabled||choice!=="yes")return;const normalized=path.endsWith("/")?path:path+"/";if(normalized.startsWith("/insights/")||last.current===normalized)return;last.current=normalized;fetch("/api/analytics/",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({path:normalized}),keepalive:true}).catch(()=>{});},[ready,enabled,choice,path]);
 function choose(value:"yes"|"no"){setChoice(value);setOpen(false);if(value==="no")last.current="";try{localStorage.setItem("ps-analytics",value);}catch{}}
 if(!enabled||!ready)return null;
 return <div className="analytics-control">{(choice===null||open)?<div className="consent-panel" role="region" aria-label="Analytics preferences"><strong>Optional visitor analytics</strong><p>Allow anonymous page-view counts? No tracking cookies, visitor IDs, or referrers. <a href="/privacy/">Privacy details</a></p><div className="actions"><button className="button primary" onClick={()=>choose("yes")}>Allow counts</button><button className="button secondary" onClick={()=>choose("no")}>Decline</button></div></div>:<button className="analytics-toggle" onClick={()=>setOpen(true)}>Analytics preferences</button>}</div>;
}
