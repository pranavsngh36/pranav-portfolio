import {ResumeLinks} from "@/components/ResumeLinks";
import Link from "next/link";
import {ContactForm} from "@/components/ContactForm";
import {profile} from "@/lib/profile";
export function Contact(){return <section id="contact" className="contact section">
 <div><p className="eyebrow">LET'S CONNECT</p><h2>Let's build something<br/><em>meaningful.</em></h2><p>I'm open to software engineering roles, technical collaborations and conversations about intelligent software.</p>
 <div className="actions"><Link className="button primary" href="/book/">Schedule an interview</Link><ResumeLinks className="button secondary"/></div>
 <div className="contact-links compact-links"><a href={"mailto:"+profile.email}><span>Email</span><strong>{profile.email}</strong></a><a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><span>LinkedIn</span><strong>Connect with me</strong></a><a href={profile.github} target="_blank" rel="noopener noreferrer"><span>GitHub</span><strong>Explore my code</strong></a></div></div>
 <div className="contact-form-wrap"><h3>Send me a message</h3><ContactForm/></div>
 </section>}
