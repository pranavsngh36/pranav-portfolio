"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CommandPalette } from "@/components/CommandPalette";
import { profile } from "@/lib/profile";

const sections = [["Experience","work"],["Projects","projects"],["Education","education"],["Skills","skills"],["GitHub","github"],["Contact","contact"]] as const;
export function Header(){
  const [theme,setTheme]=useState<"dark"|"light">("dark");
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    try{
      const t=localStorage.getItem("ps-theme");
      if(t==="dark"||t==="light"){setTheme(t);document.documentElement.dataset.theme=t;}
    }catch{/* storage may be unavailable */}
  },[]);
  useEffect(()=>{
    function close(e:KeyboardEvent){if(e.key==="Escape") setOpen(false);}
    document.addEventListener("keydown",close);
    return ()=>document.removeEventListener("keydown",close);
  },[]);
  function toggleTheme(){
    const next=theme==="dark"?"light":"dark";
    setTheme(next);document.documentElement.dataset.theme=next;
    try{localStorage.setItem("ps-theme",next);}catch{/* optional */}
  }
  return <header className="header"><nav className="nav shell" aria-label="Main navigation">
    <Link className="brand" href="/#top" aria-label="Pranav Singh home" onClick={()=>setOpen(false)}><span className="logo">P<span>S</span><i>.</i></span><span className="brand-name">{profile.name}</span></Link>
    <button className="menu-toggle icon-button" type="button" aria-expanded={open} aria-controls="navigation" aria-label={open?"Close menu":"Open menu"} onClick={()=>setOpen(v=>!v)}>☰</button>
    <div className={open?"nav-links open":"nav-links"} id="navigation">{sections.map(([label,id])=><Link key={id} href={"/#"+id} onClick={()=>setOpen(false)}>{label}</Link>)}<Link href="/blog/" onClick={()=>setOpen(false)}>Blog</Link><Link href="/lab/" onClick={()=>setOpen(false)}>Lab</Link><Link href="/recruiter/" onClick={()=>setOpen(false)}>Recruiter</Link></div>
    <div className="nav-actions"><CommandPalette/><button className="icon-button theme" type="button" aria-label={theme==="dark"?"Switch to light theme":"Switch to dark theme"} onClick={toggleTheme} title="Change theme">{theme==="dark"?"☼":"☾"}</button><a className="button compact" href={profile.resume} download>Résumé <span aria-hidden="true">↓</span></a></div>
  </nav></header>;
}
