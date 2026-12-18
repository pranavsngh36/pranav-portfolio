"use client";
import {useEffect,useState} from "react";
import type {GithubResponse,Repo} from "@/lib/github";
export function RepositorySignal({url}:{url:string}){
 const [repo,setRepo]=useState<Repo|null>(null);
 const [status,setStatus]=useState("Checking public repository metadata…");
 useEffect(()=>{const c=new AbortController();fetch("/api/github/",{signal:c.signal}).then(r=>r.json() as Promise<GithubResponse>).then(x=>{if(x.status==="unavailable"){setStatus("Live repository metadata unavailable.");return;}const r=x.data.repos.find(p=>p.url.toLowerCase()===url.toLowerCase());setRepo(r??null);setStatus(r?(x.status==="stale"?"Last successful GitHub snapshot":"Public GitHub snapshot"):"Repository not in the recent public listing.");}).catch(()=>{if(!c.signal.aborted)setStatus("Live repository metadata unavailable.");});return ()=>c.abort();},[url]);
 return <div className="repo-signal" aria-live="polite"><span>{status}</span>{repo&&<span>{repo.language||"Other"} · {repo.stars} stars · Updated {new Date(repo.updatedAt).toLocaleDateString("en-GB")}</span>}</div>
}
