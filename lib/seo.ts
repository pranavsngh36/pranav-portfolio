import type {Metadata} from "next";
export function canonicalOrigin(value=process.env.PORTFOLIO_URL){try{const u=new URL(value||"");return u.protocol==="https:"&&!u.username&&!u.password&&u.pathname==="/"&&!u.search&&!u.hash?u.origin:undefined;}catch{return undefined;}}
export function indexing(){return !!canonicalOrigin()&&process.env.ENABLE_INDEXING==="true";}
export function pageMetadata(title:string,description:string,path:string,draft=false):Metadata{
 const origin=canonicalOrigin(), allowed=indexing()&&!draft;
 return {title,description,robots:{index:allowed,follow:allowed},...(origin?{alternates:{canonical:origin+path},openGraph:{type:draft?"article":"website",title,description,url:origin+path,images:[origin+"/assets/og-card.png"]},twitter:{card:"summary_large_image",title,description,images:[origin+"/assets/og-card.png"]}}:{})};
}
