import Link from "next/link";
import {DemoLab} from "@/components/DemoLab";
import {pageMetadata} from "@/lib/seo";
export const metadata=pageMetadata("Project lab","Interactive educational demonstrations of retrieval, engineering planning and graph connectivity.","/lab/");
export default function Lab(){return <main className="shell case-study" id="main"><nav className="case-breadcrumb"><Link href="/">Portfolio</Link> / Project lab</nav><header className="case-header"><p className="eyebrow">INTERACTIVE PROJECT LAB</p><h1>Explore the ideas<span>.</span></h1><p className="case-lede">Three hands-on demonstrations of engineering concepts behind selected projects. Synthetic input, real deterministic logic, no external APIs or side effects.</p></header><DemoLab/></main>}
