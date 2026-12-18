import {spawn} from "node:child_process";
import assert from "node:assert/strict";
import {once} from "node:events";
import net from "node:net";
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,"127.0.0.1",resolve));const {port}=listener.address();await new Promise(resolve=>listener.close(resolve));const base="http://127.0.0.1:"+port;
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],{env:{...process.env,SITE_ORIGIN:base,RESEND_API_KEY:"",CONTACT_FROM:"",CONTACT_TO:"",BOOKING_URL:"",NEXT_TELEMETRY_DISABLED:"1"},stdio:"pipe"});
let output="";child.stdout.on("data",b=>output+=b);child.stderr.on("data",b=>output+=b);
try{
 let ready=false;for(let i=0;i<60;i++){try{const r=await fetch(base+"/");if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}
 assert.ok(ready,"Server failed to start: "+output);
 async function html(route){const r=await fetch(base+route);assert.equal(r.status,200,route);return r.text();}
 const home=await html("/");for(const id of ["top","work","projects","education","skills","github","contact","main"])assert.ok(home.includes('id="'+id+'"'),id);
 assert.match(home,/Pranav Singh/);assert.match(home,/noindex, nofollow/);assert.ok(!home.includes("9910587030"));
 const slugs=["documind-ai","graph-community-detection","devpulse","text-categorization","diabetes-prediction","social-media-interface","sticky-notes"];
 for(const s of slugs){assert.ok(home.includes('href="/projects/'+s+'/"'));const page=await html("/projects/"+s+"/");assert.match(page,/The challenge/);assert.match(page,/Evidence &amp; verification/);assert.match(page,/Scope &amp; limitations/);}
 assert.match(await html("/recruiter/"),/Experience at a glance/);assert.match(await html("/book/"),/not reserved until Pranav confirms/);
 const pdf=await fetch(base+"/assets/Pranav-Singh-Resume.pdf");assert.equal(pdf.status,200);assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0,5).toString(),"%PDF-");
 assert.equal((await fetch(base+"/projects/no-such-project/")).status,404);
 const contact=await fetch(base+"/api/contact/");assert.equal(contact.status,200);assert.deepEqual(await contact.json(),{enabled:false});
 const post=await fetch(base+"/api/contact/",{method:"POST",headers:{"content-type":"application/json",origin:base},body:JSON.stringify({kind:"message",name:"Test Visitor",email:"visitor@example.com",message:"This is a local smoke test only.",website:""})});assert.equal(post.status,503);
 const wrong=await fetch(base+"/api/contact/",{method:"POST",headers:{"content-type":"application/json",origin:"https://example.com"},body:"{}"});assert.equal(wrong.status,403);
 const gh=await fetch(base+"/api/github/",{signal:AbortSignal.timeout(15000)});assert.equal(gh.status,200);const info=await gh.json();assert.ok(["live","cached","stale","unavailable"].includes(info.status));console.log("GitHub runtime state:",info.status);
 for(const m of home.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g)){const r=await fetch(base+m[1]);assert.equal(r.status,200,m[1]);}
 console.log("Verified production runtime: home, 7 case studies, recruiter/booking, PDF, 404, API configuration, cross-origin rejection and assets.");
}finally{if(child.exitCode===null){child.kill("SIGTERM");await once(child,"exit");}}
