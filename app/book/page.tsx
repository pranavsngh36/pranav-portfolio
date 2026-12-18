import type {Metadata} from "next";
import Link from "next/link";
import {ContactForm} from "@/components/ContactForm";
import {safeBookingUrl} from "@/lib/booking";
export const metadata:Metadata={title:"Interview booking",description:"Request an interview with Pranav Singh."};
export const dynamic="force-dynamic";
export default function Booking(){
 const url=safeBookingUrl(process.env.BOOKING_URL);
 return <main id="main" className="shell case-study booking-page"><nav className="case-breadcrumb" aria-label="Breadcrumb"><Link href="/">Portfolio</Link> / Interview booking</nav>
 <header className="case-header"><p className="eyebrow">INTERVIEW BOOKING</p><h1>Let's talk<span>.</span></h1><p className="case-lede">Discuss an engineering role, technical collaboration or project. Share your preferred time and interview details.</p></header>
 {url&&<section className="case-panel booking-provider"><h2>Choose a time on my calendar</h2><p>Open the scheduling service to see actual availability and confirm your appointment.</p><a className="button primary mt-4" href={url} target="_blank" rel="noopener noreferrer">Open booking calendar</a></section>}
 <div className="booking-grid"><article className="case-panel"><h2>{url?"Or request another time":"Request a time"}</h2><p className="case-lede">Your requested slot is not reserved until Pranav confirms it.</p><ContactForm kind="interview"/></article><aside className="case-panel"><h2>What to include</h2><ul><li>Role and company</li><li>Preferred interview time and your time zone</li><li>Interview format and duration</li><li>Alternative availability</li></ul><Link className="text-link" href="/recruiter/">Recruiter overview</Link></aside></div></main>
}
