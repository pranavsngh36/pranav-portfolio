import {timingSafeEqual} from "node:crypto";
import {projects} from "./projects.ts";
import {articles} from "./articles.ts";
const paths=new Set(["/","/blog/","/lab/","/card/","/recruiter/","/book/","/privacy/",...projects.map(p=>"/projects/"+p.slug+"/"),...articles.map(a=>"/blog/"+a.slug+"/")]);
export function analyticsEnabled(){return process.env.ANALYTICS_ENABLED==="true"&&(process.env.ANALYTICS_ADMIN_TOKEN?.length||0)>=24;}
export function authorized(header:string|null,secret=process.env.ANALYTICS_ADMIN_TOKEN||""){const received=Buffer.from(header||""),expected=Buffer.from("Bearer "+secret);return secret.length>=24&&received.length===expected.length&&timingSafeEqual(received,expected);}
export function createAnalytics(now=Date.now){
 const counts=new Map<string,number>();let minute=-1,accepted=0;
 function prune(){const cutoff=new Date(now()-29*86400000).toISOString().slice(0,10);for(const k of counts.keys())if(k.slice(0,10)<cutoff)counts.delete(k);}
 return {record(path:unknown){if(typeof path!=="string"||!paths.has(path))return "invalid";const slot=Math.floor(now()/60000);if(slot!==minute){minute=slot;accepted=0;}if(accepted>=120)return "limited";accepted++;prune();const key=new Date(now()).toISOString().slice(0,10)+" "+path;counts.set(key,(counts.get(key)||0)+1);return "ok";},snapshot(){prune();const rows=[...counts].map(([k,count])=>({date:k.slice(0,10),path:k.slice(11),count})).sort((a,b)=>b.date.localeCompare(a.date)||a.path.localeCompare(b.path));return {total:rows.reduce((n,r)=>n+r.count,0),rows};}};
}
export const analytics=createAnalytics();
