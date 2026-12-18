"use client";
import {useEffect,useState} from "react";
import type {GithubResponse} from "@/lib/github";
import {profile} from "@/lib/profile";
function date(s:string){const d=new Date(s);return Number.isNaN(d.getTime())?"":d.toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});}
export function GithubActivity(){
 const [result,setResult]=useState<GithubResponse|null>(null);
 const [attempt,setAttempt]=useState(0);
 useEffect(()=>{const c=new AbortController();fetch("/api/github/",{signal:c.signal}).then(r=>r.ok?r.json():Promise.reject()).then(setResult).catch(()=>{if(!c.signal.aborted)setResult({status:"unavailable",message:"Live GitHub data is temporarily unavailable."});});return ()=>c.abort();},[attempt]);
 const data=result&&result.status!=="unavailable"?result.data:null;
 const state=result?.status;
 return <section id="github" className="section">
  <div className="section-head"><div><p className="eyebrow">OPEN SOURCE</p><h2>GitHub activity.</h2></div><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">Open GitHub profile</a></div>
  <p className="section-intro">Public repositories and recent public activity, retrieved from GitHub. This is not a contribution-calendar total.</p>
  {!result&&<article className="case-panel" aria-live="polite">Loading public GitHub activity…</article>}
  {result?.status==="unavailable"&&<article className="case-panel"><h3>GitHub is temporarily unavailable</h3><p>{result.message} No sample statistics are shown.</p><div className="actions"><button className="button secondary" onClick={()=>{setResult(null);setAttempt(v=>v+1);}}>Retry</button><a className="button primary" href={profile.github} target="_blank" rel="noopener noreferrer">View profile</a></div></article>}
  {data&&<><p className="github-status" role="status">{state==="stale"?"Last successful snapshot · refresh unavailable":state==="cached"?"Cached public data":"Public GitHub data"} · Updated {date(data.fetchedAt)}</p><div className="github-grid"><article className="case-panel"><h3>Public repositories</h3><div className="github-counts"><div><strong>{data.profile.publicRepos}</strong><span>Public repos</span></div><div><strong>{data.profile.followers}</strong><span>Followers</span></div></div><div className="repo-list">{data.repos.length?data.repos.map(r=><a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer"><strong>{r.name}</strong><p>{r.description||"No description provided."}</p><span>{r.language||"Other"} · {r.stars} stars · {date(r.updatedAt)}</span></a>):<p>No matching original public repositories returned.</p>}</div></article><article className="case-panel"><h3>Recent public activity</h3><p className="field-hint">Limited public event feed; events can be delayed.</p><div className="activity-list">{data.activity.length?data.activity.map(a=><div key={a.id}><strong>{a.type}</strong><span>{a.repo}</span><time dateTime={a.date}>{date(a.date)}</time></div>):<p>No recent public events returned.</p>}</div></article></div></>}
 </section>
}
