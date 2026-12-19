"use client";

import {useEffect,useId,useRef,useState} from "react";
import {profile} from "@/lib/profile";

export function ResumeDropdown(){
  const [open,setOpen]=useState(false);
  const id=useId();
  const root=useRef<HTMLDivElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);

  useEffect(()=>{
    if(!open)return;
    function dismiss(e:PointerEvent){
      if(e.target instanceof Node&&!root.current?.contains(e.target))setOpen(false);
    }
    document.addEventListener("pointerdown",dismiss);
    return ()=>document.removeEventListener("pointerdown",dismiss);
  },[open]);

  function closeAndRestoreFocus(){
    setOpen(false);
    trigger.current?.focus();
  }

  return <div ref={root} className="resume-dropdown"
    onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget))setOpen(false);}}
    onKeyDown={e=>{if(e.key==="Escape"&&open){e.preventDefault();e.stopPropagation();closeAndRestoreFocus();}}}>
    <button ref={trigger} type="button" className="button compact resume-dropdown-trigger"
      aria-expanded={open} aria-controls={id} aria-label="Download résumé"
      onClick={()=>setOpen(v=>!v)}>
      Résumé <span className="resume-chevron" aria-hidden="true">⌄</span>
    </button>
    <div id={id} className="resume-dropdown-panel" hidden={!open} role="group" aria-label="Résumé file format">
      <a href={profile.resume} download onClick={closeAndRestoreFocus} aria-label="Download résumé as PDF">
        <span>PDF</span><span className="resume-format-hint">.pdf <span aria-hidden="true">↓</span></span>
      </a>
      <a href={profile.resumeDocx} download onClick={closeAndRestoreFocus} aria-label="Download résumé as DOCX">
        <span>DOCX</span><span className="resume-format-hint">.docx <span aria-hidden="true">↓</span></span>
      </a>
    </div>
  </div>;
}
