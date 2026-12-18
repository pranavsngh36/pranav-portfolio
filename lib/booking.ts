export function safeBookingUrl(url:string|undefined):string|null{
 if(!url)return null;
 try{const u=new URL(url);return u.protocol==="https:"&&!u.username&&!u.password?u.href:null;}catch{return null;}
}
