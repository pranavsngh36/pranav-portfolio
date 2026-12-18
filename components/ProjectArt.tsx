"use client";
import {useEffect,useRef} from "react";
export function ProjectArt({art}:{art:"doc"|"graph"}){
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    if(art!=="graph")return;
    const el=canvas.current,ctx=el?.getContext("2d");if(!el||!ctx)return;
    ctx.clearRect(0,0,el.width,el.height);
    const clusters=[[143,111,"#ac8cfa"],[316,159,"#83e2b0"],[476,105,"#77b8f4"]] as const;
    const nodes:{x:number;y:number;c:number;color:string;r:number}[]=[];
    let seed=12;function rand(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
    clusters.forEach(([x,y,color],c)=>{for(let i=0;i<18;i++){const angle=rand()*Math.PI*2,radius=10+rand()*70;nodes.push({x:x+Math.cos(angle)*radius,y:y+Math.sin(angle)*radius,c,color,r:2+rand()*4});}});
    for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){const a=nodes[i],b=nodes[j],distance=Math.hypot(a.x-b.x,a.y-b.y);if((a.c===b.c&&distance<70&&rand()<.42)||(a.c!==b.c&&rand()<.017)){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle=a.c===b.c?a.color+"45":"#83749b44";ctx.stroke();}}
    nodes.forEach(n=>{ctx.beginPath();ctx.arc(n.x,n.y,n.r,0,2*Math.PI);ctx.fillStyle=n.color;ctx.shadowColor=n.color;ctx.shadowBlur=8;ctx.fill();ctx.shadowBlur=0;});
  },[art]);
  if(art==="graph")return <div className="project-art graph-art" aria-hidden="true"><canvas ref={canvas} width={620} height={280} className="network-canvas"/><span className="art-caption">Network illustration</span></div>;
  return <div className="project-art doc-art" aria-hidden="true"><div className="mock-window"><div className="mock-top"><span className="mock-icon">D</span> DocuMind <span className="mock-pill">Research</span></div><div className="mock-body"><div className="mock-side"><i/><i/><i/><i/></div><div className="mock-main"><div className="mock-question">Ask your documents</div><div className="mock-answer"><b>Grounded answer</b><i/><i/><i/><span>Source · page 3</span></div></div></div></div><span className="art-caption">Concept illustration</span></div>;
}
