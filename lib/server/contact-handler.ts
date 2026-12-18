import {composeContact,validateContact,type ContactInput} from "../contact.ts";
import {createLimiter} from "./rate-limit.ts";
export type MailConfig={apiKey?:string;from?:string;to?:string;origin?:string};
type Send=(config:MailConfig,data:ContactInput)=>Promise<void>;
const globalGate=createLimiter(30,15*60*1000);
const emailGate=createLimiter(3,15*60*1000);
function answer(status:number,message:string){return Response.json({ok:status===200,message},{status,headers:{"Cache-Control":"no-store",...(status===429?{"Retry-After":"900"}:{})}});}
export function configured(c:MailConfig){return !!(c.apiKey?.trim()&&c.from?.trim()&&c.to?.trim());}
export async function sendResend(c:MailConfig,data:ContactInput,fetcher:typeof fetch=fetch){
 const {subject,text}=composeContact(data);
 const response=await fetcher("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+c.apiKey,"Content-Type":"application/json"},body:JSON.stringify({from:c.from,to:[c.to],reply_to:data.email,subject,text}),signal:AbortSignal.timeout(8000),redirect:"error"});
 if(!response.ok)throw new Error("Provider rejected mail");
 const result:unknown=await response.json();
 if(!result||typeof result!=="object"||!("id" in result)||typeof result.id!=="string"||!result.id)throw new Error("No provider acknowledgement");
}
async function boundedJSON(req:Request){
 const reader=req.body?.getReader();if(!reader)throw new Error("empty");
 const decoder=new TextDecoder("utf-8",{fatal:true});let size=0,result="";
 try{while(true){const r=await reader.read();if(r.done)break;size+=r.value.byteLength;if(size>16384){await reader.cancel();throw new RangeError("too large");}result+=decoder.decode(r.value,{stream:true});}result+=decoder.decode();return JSON.parse(result);}
 finally{reader.releaseLock();}
}
export function createContactHandler(config:()=>MailConfig,send:Send=sendResend,gate=(email:string)=>globalGate("global")&&emailGate(email)){
 return async(req:Request)=>{
  const c=config();
  const origin=req.headers.get("origin");
  let expected:string;
  try{expected=new URL(c.origin||req.url).origin;}catch{return answer(503,"Contact service configuration is incomplete.");}
  if(!origin||origin!==expected||req.headers.get("sec-fetch-site")==="cross-site")return answer(403,"Submit this form from the portfolio website.");
  if(req.headers.get("content-type")?.split(";")[0].trim().toLowerCase()!=="application/json")return answer(415,"Expected JSON form data.");
  if(Number(req.headers.get("content-length")||0)>16384)return answer(413,"Request is too large.");
  let raw:unknown;
  try{raw=await boundedJSON(req);}catch(e){return answer(e instanceof RangeError?413:400,"Invalid or oversized form data.");}
  const parsed=validateContact(raw);if(!parsed.ok)return answer(400,parsed.message);
  if(!configured(c))return answer(503,"Email delivery is not configured. Please open an email draft instead.");
  if(!gate(parsed.data.email.toLowerCase()))return answer(429,"Too many requests. Please wait before trying again.");
  try{await send(c,parsed.data);return answer(200,parsed.data.kind==="interview"?"Interview request accepted for email delivery. Your time is not confirmed yet.":"Message accepted for email delivery.");}
  catch{return answer(502,"Email delivery could not be confirmed. Please try again later or use an email draft.");}
 };
}
