"use client";
import {useState} from "react";
import Link from "next/link";
import {retrieve,signals,rankSignals,communities,corpus} from "@/lib/demos";
export function DemoLab(){
 const [q,setQ]=useState("How does retrieval rank chunks?"),[query,setQuery]=useState<string|null>(null);
 const [selected,setSelected]=useState<string[]>(["test","ci","readme"]),[ran,setRan]=useState(false),[bridge,setBridge]=useState(false);
 const results=query!==null?retrieve(query):[];
 const ranked=rankSignals(selected);const edges:[number,number][]=[[0,1],[1,2],[2,0],[3,4],[4,5],[5,3],...(bridge?[[2,3] as [number,number]]:[])];const groups=communities(6,edges);
 return <div className="demo-stack">
  <section id="retrieval" className="case-panel demo-panel"><p className="eyebrow">DOCUMIND AI · SANDBOX</p><h2>Evidence-backed retrieval</h2><p>Run lexical matching against three synthetic pages. This is a deterministic illustration, not the actual DocuMind backend or an LLM.</p>
   <form className="demo-form" onSubmit={e=>{e.preventDefault();setQuery(q);}}><label>Ask a question<input value={q} maxLength={200} required onChange={e=>setQ(e.target.value)}/></label><button className="button primary" type="submit">Search sample pages</button></form>
   <div className="actions"><button className="button secondary" onClick={()=>{setQ("How does retrieval rank chunks?");setQuery("How does retrieval rank chunks?");}}>Try a supported question</button><button className="button secondary" onClick={()=>{setQ("What is the weather in London?");setQuery("What is the weather in London?");}}>Try insufficient evidence</button></div>
   <div className="demo-result" aria-live="polite">{query===null?<p>Run a search to inspect the result.</p>:results.length?<><h3>Retrieved evidence</h3>{results.map(r=><blockquote key={r.doc.id}><p>{r.doc.text}</p><cite>{r.doc.title} · page {r.doc.page} · {r.score} matched terms</cite></blockquote>)}</>:<><h3>Insufficient evidence</h3><p>No sample passage meets the retrieval threshold. No answer is generated.</p></>}</div>
   <details><summary>Inspect all synthetic pages</summary>{corpus.map(d=><p key={d.id}><strong>Page {d.page}:</strong> {d.text}</p>)}</details><Link className="text-link" href="/projects/documind-ai/">Full case study</Link>
  </section>
  <section id="planner" className="case-panel demo-panel"><p className="eyebrow">DEVPULSE · SANDBOX</p><h2>Prioritise repository findings</h2><p>Select hypothetical maintenance signals. The scores reflect the documented v2 priority rules; no actual repository is scanned or modified.</p>
  <div className="demo-checks">{signals.map(s=><label key={s.id}><input type="checkbox" checked={selected.includes(s.id)} onChange={e=>{setSelected(old=>e.target.checked?[...old,s.id]:old.filter(x=>x!==s.id));setRan(false);}}/>{s.label}</label>)}</div><button className="button primary" onClick={()=>setRan(true)}>Rank findings</button>
  <div className="demo-result" aria-live="polite">{!ran?<p>Choose signals and rank them.</p>:ranked.length?<ol>{ranked.map((s,i)=><li key={s.id}><strong>{i+1}. {s.label} ({s.score})</strong><p>{s.action}</p></li>)}</ol>:<p>No findings selected; consider reviewing the curated task catalog.</p>}</div><Link className="text-link" href="/projects/devpulse/">Full case study</Link></section>
  <section id="network" className="case-panel demo-panel"><p className="eyebrow">GRAPH ANALYTICS · SANDBOX</p><h2>Explore graph connectivity</h2><p>Toggle a bridge between two synthetic groups to see how connected components change. Connected components are a basic graph technique, not the project's actual temporal community detection model.</p>
  <label className="demo-switch"><input type="checkbox" checked={bridge} onChange={e=>setBridge(e.target.checked)}/>Connect the groups with a bridge</label>
  <div className="network-demo" aria-hidden="true"><div className="network-group">{["A","B","C"].map(x=><span key={x}>{x}</span>)}</div><div className={bridge?"network-bridge connected":"network-bridge"}>{bridge?"Connected":"Separated"}</div><div className={bridge?"network-group":"network-group second"}>{["D","E","F"].map(x=><span key={x}>{x}</span>)}</div></div>
  <div className="demo-result" aria-live="polite"><h3>{groups.length} connected {groups.length===1?"component":"components"}</h3><p>{groups.map(g=>g.map(n=>String.fromCharCode(65+n)).join(", ")).join(" | ")}</p></div><Link className="text-link" href="/projects/graph-community-detection/">Full case study</Link></section>
 </div>
}
