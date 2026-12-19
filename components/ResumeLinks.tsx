import {profile} from "@/lib/profile";

/** Both formats use the same approved public résumé content. */
export function ResumeLinks({className="button secondary",compact=false}:{className?:string;compact?:boolean}){
 return <span className={compact?"resume-links compact-resume":"resume-links"} role="group" aria-label="Download résumé">
  <a className={className} href={profile.resume} download aria-label="Download résumé as PDF">{compact?"PDF":"Résumé PDF"} <span aria-hidden="true">↓</span></a>
  <a className={className} href={profile.resumeDocx} download aria-label="Download résumé as DOCX">{compact?"DOCX":"Résumé DOCX"} <span aria-hidden="true">↓</span></a>
 </span>;
}
