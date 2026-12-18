import {profile} from "./profile.ts";
export function escapeVCard(text:string){return text.replace(/\\/g,"\\\\").replace(/\r\n|\r|\n/g,"\\n").replace(/[,;]/g,"\\$&");}
export function vCard(){return ["BEGIN:VCARD","VERSION:3.0","N:Singh;Pranav;;;","FN:"+escapeVCard(profile.name),"TITLE:Software Engineer","EMAIL;TYPE=INTERNET:"+escapeVCard(profile.email),"URL:"+profile.github,"END:VCARD",""].join("\r\n");}
