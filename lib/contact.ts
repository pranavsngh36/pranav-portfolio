export type ContactKind="message"|"interview";
export type ContactInput={kind:ContactKind;name:string;email:string;company:string;message:string;website:string;requestedAt?:string;timezone?:string};
export type ContactValidation={ok:true;data:ContactInput}|{ok:false;message:string};
const emailPattern=/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
const clean=(v:unknown,max:number)=>typeof v==="string"&&v.trim().length<=max?v.trim():null;
export function validateContact(input:unknown,now=Date.now()):ContactValidation{
 if(!input||typeof input!=="object"||Array.isArray(input))return {ok:false,message:"Invalid form data."};
 const raw=input as Record<string,unknown>;
 const kind=raw.kind;
 const name=clean(raw.name,100),email=clean(raw.email,254),company=clean(raw.company??"",120),message=clean(raw.message,2000),website=clean(raw.website??"",200);
 if(kind!=="message"&&kind!=="interview")return {ok:false,message:"Choose a valid enquiry type."};
 if(!name||name.length<2||/[\r\n\u0000-\u001f]/.test(name))return {ok:false,message:"Enter a valid name (2–100 characters)."};
 if(!email||!emailPattern.test(email)||/[\r\n]/.test(email))return {ok:false,message:"Enter a valid email address."};
 if(company===null||/[\r\n\u0000-\u001f]/.test(company))return {ok:false,message:"Company must be at most 120 characters."};
 if(!message||message.length<10||message.includes("\u0000"))return {ok:false,message:"Enter a message of 10–2,000 characters."};
 if(website===null||website!=="")return {ok:false,message:"Your request could not be accepted."};
 let requestedAt:string|undefined,timezone:string|undefined;
 if(kind==="interview"){
  const date=clean(raw.requestedAt,40),zone=clean(raw.timezone,80);
  if(!date||!zone||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/.test(date))return {ok:false,message:"Choose a future date and time."};
  const stamp=Date.parse(date);
  if(!Number.isFinite(stamp)||new Date(stamp).toISOString().slice(0,19)!==date.slice(0,19)||stamp<=now||stamp>now+90*86400000)return {ok:false,message:"Choose a time within the next 90 days."};
  try{new Intl.DateTimeFormat("en",{timeZone:zone});}catch{return {ok:false,message:"Choose a valid time zone."};}
  requestedAt=new Date(stamp).toISOString();timezone=zone;
 }
 return {ok:true,data:{kind,name,email,company,message,website,requestedAt,timezone}};
}
export function composeContact(data:ContactInput){
 const subject=data.kind==="interview"?"Portfolio interview request":"Portfolio enquiry";
 const when=data.requestedAt&&data.timezone?new Intl.DateTimeFormat("en-GB",{dateStyle:"full",timeStyle:"short",timeZone:data.timezone}).format(new Date(data.requestedAt))+" ("+data.timezone+")":null;
 const text=["Name: "+data.name,"Email: "+data.email,"Company: "+(data.company||"Not specified"),...(when?["Requested time: "+when,"UTC: "+data.requestedAt,"This is a request, not a confirmed booking."]:[]),"",data.message].join("\n");
 return {subject,text};
}
export function buildEmailDraft(data:ContactInput,email:string){const {subject,text}=composeContact(data);return "mailto:"+email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(text);}
