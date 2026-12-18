import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {articles,getArticle} from "@/lib/articles";
import {pageMetadata} from "@/lib/seo";
type Props={params:Promise<{slug:string}>};
export const dynamicParams=false;
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}));}
export async function generateMetadata({params}:Props):Promise<Metadata>{const a=getArticle((await params).slug);return a?pageMetadata(a.title,a.summary,"/blog/"+a.slug+"/",true):{title:"Article not found"};}
export default async function Article({params}:Props){const a=getArticle((await params).slug);if(!a)notFound();return <main className="shell case-study" id="main"><nav className="case-breadcrumb"><Link href="/blog/">Blog</Link> / {a.category}</nav><header className="case-header article-header"><p className="eyebrow">{a.category} · {a.minutes} min read · Draft</p><h1>{a.title}<span>.</span></h1><p className="case-lede">{a.summary}</p></header><div className="article-layout"><aside className="case-panel article-toc"><h2>In this article</h2>{a.sections.map((s,i)=><a className="text-link" key={s.heading} href={"#section-"+i}>{s.heading}</a>)}</aside><article className="case-panel article-body">{a.sections.map((s,i)=><section key={s.heading} id={"section-"+i}><h2>{s.heading}</h2>{s.paragraphs.map(p=><p key={p}>{p}</p>)}</section>)}<div className="actions"><Link className="button primary" href={"/projects/"+a.related+"/"}>Related case study</Link><Link href="/blog/" className="button secondary">All articles</Link></div></article></div></main>}
