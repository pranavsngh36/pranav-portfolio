import {articles} from "./articles.ts";
import {projects} from "./projects.ts";
import {profile} from "./profile.ts";
export type Command={label:string;hint:string;href:string;download?:boolean;external?:boolean};
export const commands:readonly Command[]=[
 {label:"Home",hint:"Overview",href:"/"},
 {label:"Experience",hint:"Career",href:"/#work"},
 {label:"Project gallery",hint:"Projects",href:"/#projects"},
 {label:"Education",hint:"Academic background",href:"/#education"},
 {label:"Skills",hint:"Technical toolkit",href:"/#skills"},
 {label:"GitHub activity",hint:"Public repositories",href:"/#github"},
 {label:"Recruiter overview",hint:"Hiring snapshot",href:"/recruiter/"},
 {label:"Book an interview",hint:"Contact",href:"/book/"},
 {label:"Contact",hint:"Send an enquiry",href:"/#contact"},
 {label:"Download résumé",hint:"PDF",href:profile.resume,download:true},
 {label:"Download résumé",hint:"DOCX",href:profile.resumeDocx,download:true},
 {label:"LinkedIn profile",hint:"External website",href:profile.linkedin,external:true},
 {label:"Engineering blog",hint:"Articles",href:"/blog/"},
 {label:"Interactive project lab",hint:"Demonstrations",href:"/lab/"},
 {label:"Digital business card",hint:"Contact QR vCard",href:"/card/"},
 {label:"Privacy",hint:"Analytics preferences",href:"/privacy/"},
 ...articles.map(a=>({label:a.title,hint:"Blog article",href:"/blog/"+a.slug+"/"})),
 ...projects.map(p=>({label:p.title,hint:"Case study · "+p.label,href:"/projects/"+p.slug+"/"})),
 {label:"DocuMind AI live demo",hint:"Read-only benchmark replay",href:"https://pranavsngh36.github.io/documind-ai/",external:true}
];
export function searchCommands(query:string){const words=query.trim().toLowerCase().split(/\s+/).filter(Boolean);return commands.filter(c=>words.every(w=>(c.label+" "+c.hint).toLowerCase().includes(w)));}
