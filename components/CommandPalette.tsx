"use client";
import {useEffect,useRef,useState} from "react";
import {useRouter} from "next/navigation";
import {searchCommands,type Command} from "@/lib/commands";
export function CommandPalette(){
 const dialog=useRef<HTMLDialogElement>(null),search=useRef<HTMLInputElement>(null),previous=useRef<HTMLElement|null>(null);
 const router=useRouter();
 const [query,setQuery]=useState(""),[index,setIndex]=useState(0);
 const results=searchCommands(query);
 function open(){const d=dialog.current;if(!d||d.open)return;previous.current=document.activeElement as HTMLElement;setQuery("");setIndex(0);d.showModal();search.current?.focus();}
 function close(){dialog.current?.close();previous.current?.focus();}
 useEffect(()=>{function key(e:KeyboardEvent){if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();open();}}document.addEventListener("keydown",key);return()=>document.removeEventListener("keydown",key);},[]);
 useEffect(()=>{if(dialog.current?.open)dialog.current.querySelector('[data-selected="true"]')?.scrollIntoView({block:"nearest"});},[index,query]);
 function go(command:Command){close();if(command.download){const a=document.createElement("a");a.href=command.href;a.download="";a.click();}else if(command.external){window.open(command.href,"_blank","noopener,noreferrer");}else router.push(command.href);}
 return <><button className="icon-button command-trigger" type="button" aria-label="Open command palette" title="Search (Ctrl or Cmd + K)" onClick={open}>⌘</button><dialog ref={dialog} className="command-dialog" aria-labelledby="command-title" onCancel={e=>{e.preventDefault();close();}} onClick={e=>{if(e.target===dialog.current)close();}}>
 <div className="command-head"><h2 id="command-title">Navigate portfolio</h2><button className="icon-button" type="button" aria-label="Close command palette" onClick={close}>×</button></div>
 <input ref={search} role="combobox" aria-autocomplete="list" aria-controls="command-results" aria-expanded="true" aria-activedescendant={results.length?"command-"+index:undefined} value={query} placeholder="Find a page, project or action…" onChange={e=>{setQuery(e.target.value);setIndex(0);}} onKeyDown={e=>{if(e.key==="ArrowDown"){e.preventDefault();setIndex(v=>Math.min(v+1,Math.max(results.length-1,0)));}else if(e.key==="ArrowUp"){e.preventDefault();setIndex(v=>Math.max(v-1,0));}else if(e.key==="Enter"&&results[index]){e.preventDefault();go(results[index]);}}}/>
 <div id="command-results" role="listbox" className="command-list">{results.length?results.map((c,i)=><button key={c.href} type="button" role="option" id={"command-"+i} aria-selected={i===index} data-selected={i===index} tabIndex={-1} onMouseEnter={()=>setIndex(i)} onClick={()=>go(c)}><strong>{c.label}</strong><span>{c.hint}</span></button>):<p>No matching commands.</p>}</div>
 <p className="field-hint">Use arrow keys to navigate, Enter to open, Escape to close.</p>
 </dialog></>
}
