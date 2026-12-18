// Process-local backstop; shared/distributed rate limiting is required before scaling.
export function createLimiter(limit:number,windowMs:number,now:()=>number=Date.now){
 const windows=new Map<string,{count:number;reset:number}>();
 return (key:string)=>{
  const t=now();for(const [k,v] of windows)if(v.reset<=t)windows.delete(k);
  const existing=windows.get(key);
  if(existing){if(existing.count>=limit)return false;existing.count++;return true;}
  if(windows.size>=2048)return false;
  windows.set(key,{count:1,reset:t+windowMs});return true;
 };
}
