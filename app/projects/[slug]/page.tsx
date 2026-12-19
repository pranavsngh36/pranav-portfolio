import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {pageMetadata} from "@/lib/seo";
import {getProject,projects} from "@/lib/projects";
import {RepositorySignal} from "@/components/RepositorySignal";
import {ProjectArt} from "@/components/ProjectArt";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{
  const p=getProject((await params).slug);
  return p?pageMetadata(p.title,p.summary,"/projects/"+p.slug+"/"):{title:"Project not found"};
}
export default async function CaseStudy({params}:Props){
  const p=getProject((await params).slug);if(!p)notFound();
  const next=projects[(projects.indexOf(p)+1)%projects.length];
  return <main id="main" className="shell case-study">
    <nav aria-label="Breadcrumb" className="case-breadcrumb flex flex-wrap items-center gap-3"><Link href="/#projects">Projects</Link><span aria-hidden="true">/</span><span>{p.title}</span></nav>
    <header className="case-header">
      <p className="eyebrow">{p.label} · {p.date}</p><h1>{p.title}<span>.</span></h1>
      <p className="case-lede">{p.summary}</p><p className="case-status">{p.status}</p>
      <div className="chips">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
      <div className="actions">{p.repo&&<a className="button primary" href={p.repo} target="_blank" rel="noopener noreferrer">View source</a>}{p.demo&&<a className="button primary" href={p.demo} target="_blank" rel="noopener noreferrer">{p.slug==="documind-ai"?"Open live demo":"Open original demo"}</a>}{["documind-ai","devpulse","graph-community-detection"].includes(p.slug)&&<Link className="button primary" href={"/lab/#"+({"documind-ai":"retrieval","devpulse":"planner","graph-community-detection":"network"}[p.slug])}>Try interactive demo</Link>}<Link className="button secondary" href="/#projects">All projects</Link></div>
    {p.repo&&<RepositorySignal url={p.repo}/>}
    </header>
    {p.art&&<div className="case-art"><ProjectArt art={p.art}/></div>}
    <div className="case-grid grid grid-cols-1 gap-4 md:grid-cols-2">
      <article className="case-panel"><h2>The challenge</h2><p>{p.challenge}</p></article>
      <article className="case-panel"><h2>Engineering approach</h2><ul>{p.approach.map(a=><li key={a}>{a}</li>)}</ul></article>
    </div>
    <section className="case-panel case-architecture"><h2>How it fits together</h2><p>Conceptual project flow</p><ol className="architecture-flow">{p.architecture.map(step=><li key={step}>{step}</li>)}</ol></section>
    <div className="case-grid grid grid-cols-1 gap-4 md:grid-cols-2">
      <article className="case-panel"><h2>Evidence &amp; verification</h2><p>{p.verification}</p></article>
      <article className="case-panel"><h2>Scope &amp; limitations</h2><p>{p.limitations}</p></article>
    </div>
    <div className="case-next"><div><p className="eyebrow">NEXT PROJECT</p><h2>{next.title}</h2></div><Link className="button primary" href={"/projects/"+next.slug+"/"}>Read case study</Link></div>
  </main>
}
