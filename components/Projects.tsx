"use client";
import {useState} from "react";
import Link from "next/link";
import {filters,filterProjects,type Filter} from "@/lib/projects";
import {profile} from "@/lib/profile";
import {ProjectArt} from "@/components/ProjectArt";
export function Projects(){
  const [filter,setFilter]=useState<Filter>("all");
  const visible=filterProjects(filter);
  return <section id="projects" className="section">
    <div className="section-head"><div><p className="eyebrow">SELECTED PROJECTS</p><h2>Things I've built.</h2></div><a className="text-link" href={profile.github} target="_blank" rel="noopener noreferrer">View GitHub profile</a></div>
    <p className="section-intro">A collection of personal and academic projects, from intelligent research tools to full-stack applications.</p>
    <div className="filters" role="group" aria-label="Filter projects">{filters.map(f=><button type="button" key={f.value} aria-pressed={filter===f.value} onClick={()=>setFilter(f.value)}>{f.label}</button>)}</div>
    <div className="project-grid">{visible.map(p=><article className={p.featured?"project featured":"project"} key={p.slug} data-category={p.category}>{p.art&&<ProjectArt art={p.art}/>}<div className="project-content">
      <div className="project-meta"><span>{p.label}</span><span>{p.date}</span></div>
      <h3>{p.title}</h3><p>{p.summary}</p><div className="chips">{p.tech.map(t=><span key={t}>{t}</span>)}</div>
      <div className="project-links"><Link className="text-link" href={"/projects/"+p.slug+"/"} aria-label={"Read "+p.title+" case study"}>Read case study</Link>{p.demo&&<a className="text-link" href={p.demo} target="_blank" rel="noopener noreferrer" aria-label={"Open "+p.title+" live demo"}>Live demo ↗</a>}</div>
    </div></article>)}</div>
    <p className="sr-only" aria-live="polite">{visible.length} projects shown</p>
  </section>
}
