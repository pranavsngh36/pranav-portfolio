import {githubUser,type GithubSnapshot,type GithubResponse,type Repo,type Activity} from "../github.ts";
type Obj=Record<string,unknown>;
function obj(value:unknown):Obj{return value&&typeof value==="object"&&!Array.isArray(value)?value as Obj:{};}
const str=(v:unknown,max=200)=>typeof v==="string"?v.slice(0,max):"";
const number=(v:unknown)=>typeof v==="number"&&Number.isSafeInteger(v)&&v>=0?v:0;
const validDate=(v:unknown)=>typeof v==="string"&&Number.isFinite(Date.parse(v));
const safeRepo=(v:string)=>/^[A-Za-z0-9_.-]{1,100}$/.test(v)&&v!=="."&&v!=="..";
const eventTypes:Record<string,string>={PushEvent:"Pushed code",PullRequestEvent:"Pull request activity",IssuesEvent:"Issue activity",CreateEvent:"Created a ref",ReleaseEvent:"Release activity",IssueCommentEvent:"Issue comment"};
export function normalizeGithub(profile:unknown,repositories:unknown,events:unknown,now=Date.now()):GithubSnapshot{
 const p=obj(profile);
 if(str(p.login).toLowerCase()!==githubUser||!Array.isArray(repositories)||!Array.isArray(events))throw Error("Unexpected GitHub response");
 const repos:Repo[]=repositories.map(obj).filter(r=>r.private===false&&r.fork===false&&obj(r.owner).login===githubUser&&safeRepo(str(r.name))&&validDate(r.updated_at)).map(r=>({name:str(r.name),description:str(r.description,240)||null,url:"https://github.com/"+githubUser+"/"+encodeURIComponent(str(r.name)),language:str(r.language,60)||null,stars:number(r.stargazers_count),updatedAt:str(r.updated_at)})).slice(0,6);
 const eventsNormalized:Activity[]=events.map(obj).filter(e=>e.public===true&&Object.hasOwn(eventTypes,str(e.type))&&validDate(e.created_at)&&str(obj(e.repo).name).split("/").length===2&&str(obj(e.repo).name).split("/").every(safeRepo)&&str(e.id)).map(e=>({id:str(e.id),type:eventTypes[str(e.type)],repo:str(obj(e.repo).name),date:str(e.created_at)}));
 const unique=[...new Map(eventsNormalized.map(e=>[e.id,e])).values()];
 const activity=unique.slice(0,6);
 const activityDays=Array.from({length:30},(_,i)=>{const date=new Date(now-(29-i)*86400000).toISOString().slice(0,10);return {date,count:unique.filter(e=>new Date(e.date).toISOString().slice(0,10)===date&&Date.parse(e.date)<=now).length};});
 return {profile:{login:githubUser,publicRepos:number(p.public_repos),followers:number(p.followers),url:"https://github.com/"+githubUser},repos,activity,activityDays,fetchedAt:new Date(now).toISOString()};
}
export function createGithubService(fetcher:typeof fetch=fetch,now=Date.now,ttl=15*60*1000){
 let cache:GithubSnapshot|undefined,loaded=0,pending:Promise<GithubResponse>|undefined,failedUntil=0;
 const unavailable:GithubResponse={status:"unavailable",message:"Live GitHub data is temporarily unavailable. Visit the GitHub profile for current activity."};
 async function refresh(token?:string):Promise<GithubResponse>{
  try{
   const headers:Record<string,string>={Accept:"application/vnd.github+json","User-Agent":"Pranav-Portfolio"};
   if(token)headers.Authorization="Bearer "+token;
   const paths=["/users/"+githubUser,"/users/"+githubUser+"/repos?type=owner&sort=updated&direction=desc&per_page=30","/users/"+githubUser+"/events/public?per_page=30"];
   const result=await Promise.all(paths.map(async path=>{const r=await fetcher("https://api.github.com"+path,{headers,signal:AbortSignal.timeout(5000),redirect:"error",cache:"no-store"});if(!r.ok)throw Error("GitHub API unavailable");return r.json();}));
   cache=normalizeGithub(result[0],result[1],result[2],now());loaded=now();failedUntil=0;
   return {status:"live",data:cache};
  }catch{failedUntil=now()+60_000;return cache?{status:"stale",data:cache}:unavailable;}
 }
 return async(token?:string):Promise<GithubResponse>=>{
  if(cache&&now()-loaded<ttl)return {status:"cached",data:cache};
  if(now()<failedUntil)return cache?{status:"stale",data:cache}:unavailable;
  if(!pending){pending=refresh(token).finally(()=>{pending=undefined;});}
  return pending;
 };
}
