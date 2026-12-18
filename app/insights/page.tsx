import {Insights} from "@/components/Insights";
export const metadata={title:"Visitor insights",robots:{index:false,follow:false}};
export default function Page(){return <main id="main" className="shell case-study"><header className="case-header"><h1>Visitor insights<span>.</span></h1><p className="case-lede">Opt-in page views, not unique visitors. In-memory rolling 30-day counts; reset on restart and not shared across server instances.</p></header><Insights/></main>}
