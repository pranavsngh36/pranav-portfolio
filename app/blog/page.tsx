import type {Metadata} from "next";
import Link from "next/link";
import {BlogIndex} from "@/components/BlogIndex";
import {pageMetadata} from "@/lib/seo";
export const metadata:Metadata=pageMetadata("Engineering blog","Notes on software engineering, RAG and developer tooling.","/blog/");
export default function Blog(){return <main className="shell case-study" id="main"><nav className="case-breadcrumb"><Link href="/">Portfolio</Link> / Blog</nav><header className="case-header"><p className="eyebrow">ENGINEERING NOTES</p><h1>Thinking in systems<span>.</span></h1><p className="case-lede">Practical articles on building, testing and reasoning about software. Drafts for Pranav’s review before publication.</p></header><BlogIndex/></main>}
