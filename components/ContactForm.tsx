"use client";
import Link from "next/link";
import {useEffect,useState,type FormEvent} from "react";
import {validateContact,buildEmailDraft,type ContactInput,type ContactKind} from "@/lib/contact";
import {profile} from "@/lib/profile";

export function ContactForm({kind="message"}:{kind?:ContactKind}){
 const [enabled,setEnabled]=useState<boolean|null>(null);
 const [busy,setBusy]=useState(false);
 const [status,setStatus]=useState<{error:boolean;text:string;sent?:boolean}|null>(null);
 const [draft,setDraft]=useState<string|null>(null);
 const [zone,setZone]=useState("UTC");
 useEffect(()=>{
  const c=new AbortController();setZone(Intl.DateTimeFormat().resolvedOptions().timeZone||"UTC");
  fetch("/api/contact/",{signal:c.signal}).then(r=>r.ok?r.json():Promise.reject()).then(x=>setEnabled(x.enabled===true)).catch(()=>{if(!c.signal.aborted)setEnabled(false);});
  return ()=>c.abort();
 },[]);
 function formData(form:HTMLFormElement):ContactInput|{error:string}{
  const f=new FormData(form),date=String(f.get("requestedAt")||"");
  let requestedAt:string|undefined;
  if(kind==="interview"&&date){const d=new Date(date);if(Number.isNaN(d.getTime()))return {error:"Choose a valid future date and time."};requestedAt=d.toISOString();}
  const parsed=validateContact({kind,name:f.get("name"),email:f.get("email"),company:f.get("company"),message:f.get("message"),website:f.get("website"),requestedAt,timezone:zone});
  return parsed.ok?parsed.data:{error:parsed.message};
 }
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(busy)return;
  const form=e.currentTarget,d=formData(form);
  if("error" in d){setStatus({error:true,text:d.error});return;}
  const emailDraft=buildEmailDraft(d,profile.email);
  setDraft(emailDraft);
  if(enabled!==true){setStatus({error:false,text:"Email delivery is not configured. Open your email draft below to send the request yourself."});return;}
  setBusy(true);setStatus(null);
  try{
   const response=await fetch("/api/contact/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(d),signal:AbortSignal.timeout(28000)});
   const result=await response.json();
   if(!response.ok||result.ok!==true){setStatus({error:true,text:typeof result.message==="string"?result.message:"The request could not be sent."});return;}
   setStatus({error:false,text:kind==="message"?"Message sent":result.message,sent:true});form.reset();setDraft(null);
  }catch{setStatus({error:true,text:"The delivery result could not be confirmed. You can use the email draft instead."});}
  finally{setBusy(false);}
 }
 return <form className="contact-form" onSubmit={submit}>
  <div className="form-pair"><label>Your name<input name="name" autoComplete="name" required minLength={2} maxLength={100} placeholder="Jane Smith"/></label><label>Email<input name="email" autoComplete="email" type="email" required maxLength={254} placeholder="jane@company.com"/></label></div>
  <label>Company <span className="muted">(optional)</span><input name="company" autoComplete="organization" maxLength={120} placeholder="Company name"/></label>
  {kind==="interview"&&<label>Preferred time ({zone})<input name="requestedAt" type="datetime-local" required/><span className="field-hint">Your local time. This is a request, not a reserved calendar slot.</span></label>}
  <label>{kind==="interview"?"Role and interview details":"Message"}<textarea name="message" rows={4} required minLength={10} maxLength={2000} placeholder={kind==="interview"?"Role, interview format, and any alternative times":"Tell me what you have in mind"}/></label>
  <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
  <p className="field-hint">Your details are forwarded to the configured contact provider to respond to your enquiry. <Link href="/privacy/">Privacy details</Link>. {enabled===null?"Checking email availability…":enabled?"Contact service is configured.":"A prepared email draft is available without server email configuration."}</p>
  <button className="button primary" disabled={busy||enabled===null} type="submit">{busy?"Sending…":enabled===true?(kind==="interview"?"Request interview":"Send message"):"Prepare email draft"}</button>
  {status&&<p role={status.error?"alert":"status"} className={status.error?"form-feedback error":status.sent?"form-feedback success":"form-feedback"}>{status.sent&&<span className="form-success-check" aria-hidden="true">✓</span>}{status.text}</p>}
  {draft&&<a className="button secondary" href={draft}>Open email draft</a>}
 </form>
}
