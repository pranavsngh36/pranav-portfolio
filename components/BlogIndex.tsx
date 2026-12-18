"use client";
import {useState} from "react";
import Link from "next/link";
import {articles,filterArticles} from "@/lib/articles";
export function BlogIndex(){
 const [query,setQuery]=useState(""),[category,setCategory]=useState("All");
 const filtered=filterArticles(query,category);
 return <><div className="blog-controls"><label className="blog-search">Search articles<input type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search engineering topics"/></label><label className="blog-search">Topic<select value={category} onChange={e=>setCategory(e.target.value)}>{["All",...new Set(articles.map(a=>a.category))].map(c=><option key={c}>{c}</option>)}</select></label></div>
 <p className="field-hint" role="status">{filtered.length} {filtered.length===1?"article":"articles"}</p><div className="blog-grid">{filtered.map(a=><article className="case-panel blog-card" key={a.slug}><p className="eyebrow">{a.category}</p><h2>{a.title}</h2><p>{a.summary}</p><p className="field-hint">{a.minutes} min read · Draft</p><Link className="text-link" href={"/blog/"+a.slug+"/"}>Read article</Link></article>)}</div>{!filtered.length&&<p>No articles match. Try another search.</p>}</>
}
