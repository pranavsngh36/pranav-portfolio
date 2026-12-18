import {analytics,analyticsEnabled,authorized} from "@/lib/analytics";
export const dynamic="force-dynamic";
const reply=(data:unknown,status=200)=>Response.json(data,{status,headers:{"Cache-Control":"no-store"}});
export function GET(req:Request){if(!analyticsEnabled())return reply({error:"Disabled"},503);if(!authorized(req.headers.get("authorization")))return reply({error:"Unauthorized"},401);return reply(analytics.snapshot());}
export async function POST(req:Request){
 if(!analyticsEnabled())return reply({error:"Disabled"},503);
 const origin=process.env.SITE_ORIGIN||new URL(req.url).origin;if(req.headers.get("origin")!==origin)return reply({error:"Origin rejected"},403);
 if(!req.headers.get("content-type")?.startsWith("application/json"))return reply({error:"JSON required"},415);
 try{const reader=req.body?.getReader();if(!reader)return reply({error:"Invalid body"},400);let bytes=0;const decoder=new TextDecoder();let body="";while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.length;if(bytes>512){await reader.cancel();return reply({error:"Too large"},413);}body+=decoder.decode(value,{stream:true});}body+=decoder.decode();const data=JSON.parse(body);if(!data||Object.keys(data).length!==1)return reply({error:"Invalid event"},400);const result=analytics.record(data.path);return reply({status:result},result==="ok"?202:result==="limited"?429:400);}catch{return reply({error:"Invalid JSON"},400);}
}
