import {spawn} from "node:child_process";
import assert from "node:assert/strict";
import {once} from "node:events";
import net from "node:net";
const listener=net.createServer();await new Promise(resolve=>listener.listen(0,"127.0.0.1",resolve));const {port}=listener.address();await new Promise(resolve=>listener.close(resolve));const base="http://127.0.0.1:"+port;
const child=spawn(process.execPath,["node_modules/next/dist/bin/next","start","-H","127.0.0.1","-p",String(port)],{env:{...process.env,SITE_ORIGIN:base,CONTACT_PROVIDER:"",EMAIL_SERVICE_URL:"",EMAIL_SERVICE_TOKEN:"",FORMSPREE_FORM_ID:"",RESEND_API_KEY:"",CONTACT_FROM:"",CONTACT_TO:"",BOOKING_URL:"",ANALYTICS_ENABLED:"true",ANALYTICS_ADMIN_TOKEN:"local-smoke-test-only-token-123456789",NEXT_TELEMETRY_DISABLED:"1"},stdio:"pipe"});
let output="";child.stdout.on("data",b=>output+=b);child.stderr.on("data",b=>output+=b);
try{
 let ready=false;for(let i=0;i<60;i++){try{const r=await fetch(base+"/");if(r.ok){ready=true;break;}}catch{}await new Promise(r=>setTimeout(r,250));}
 assert.ok(ready,"Server failed to start: "+output);
 async function html(route){const r=await fetch(base+route);assert.equal(r.status,200,route);return r.text();}
 const home=await html("/");for(const id of ["top","work","projects","education","skills","github","contact","main"])assert.ok(home.includes('id="'+id+'"'),id);
 const header=home.match(/<header class="header">[\s\S]*?<\/header>/)?.[0];assert.ok(header,"header missing");
 assert.equal((header.match(/aria-label="Download résumé"/g)||[]).length,1);
 assert.match(header,/class="button compact resume-dropdown-trigger"[^>]*aria-expanded="false"/);
 assert.match(header,/class="resume-dropdown-panel"[^>]*hidden=""/);
 for(const format of ["pdf","docx"]){assert.match(header,new RegExp('href="/assets/Pranav-Singh-Resume\\.'+format+'"[^>]*download=""'));}
 assert.ok(!header.includes("compact-resume"));
 assert.match(home,/Pranav Singh/);assert.match(home,/noindex, nofollow/);assert.ok(!home.includes("9910587030"));
 const slugs=["documind-ai","graph-community-detection","devpulse","text-categorization","diabetes-prediction","social-media-interface","sticky-notes"];
 for(const s of slugs){assert.ok(home.includes('href="/projects/'+s+'/"'));const page=await html("/projects/"+s+"/");assert.match(page,/The challenge/);assert.match(page,/Evidence &amp; verification/);assert.match(page,/Scope &amp; limitations/);}
 assert.match(await html("/recruiter/"),/Experience at a glance/);assert.match(await html("/book/"),/not reserved until Pranav confirms/);
 const docx=await fetch(base+"/assets/Pranav-Singh-Resume.docx");assert.equal(docx.status,200);assert.equal(Buffer.from(await docx.arrayBuffer()).subarray(0,4).toString("hex"),"504b0304");
 assert.ok(home.includes('href="/" aria-label="Pranav Singh home"')||home.includes('aria-label="Pranav Singh home" href="/"'));
 assert.ok(home.includes("https://pranavsngh36.github.io/documind-ai/"));
 for(const logo of ["cision","tracxn","mymoneymantra"]){const r=await fetch(base+"/assets/companies/"+logo+".png");assert.equal(r.status,200);assert.equal(Buffer.from(await r.arrayBuffer()).subarray(0,8).toString("hex"),"89504e470d0a1a0a");}
 for(const [logo,mime] of [["cardiff-university.svg","image/svg+xml"],["aktu.png","image/png"]]) {
  const path="/assets/education/"+logo;
  assert.ok(home.includes('src="'+path+'"'),"Missing education logo: "+logo);
  const r=await fetch(base+path);assert.equal(r.status,200,path);assert.ok(r.headers.get("content-type")?.includes(mime),path);
  const bytes=Buffer.from(await r.arrayBuffer());
  if(mime==="image/png")assert.equal(bytes.subarray(0,8).toString("hex"),"89504e470d0a1a0a");
  else assert.match(bytes.toString(),/<svg\b/);
 }
 const pdf=await fetch(base+"/assets/Pranav-Singh-Resume.pdf");assert.equal(pdf.status,200);assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0,5).toString(),"%PDF-");
 assert.equal((await fetch(base+"/projects/no-such-project/")).status,404);
 const contact=await fetch(base+"/api/contact/");assert.equal(contact.status,200);assert.deepEqual(await contact.json(),{enabled:false});
 const post=await fetch(base+"/api/contact/",{method:"POST",headers:{"content-type":"application/json",origin:base},body:JSON.stringify({kind:"message",name:"Test Visitor",email:"visitor@example.com",message:"This is a local smoke test only.",website:""})});assert.equal(post.status,503);
 const wrong=await fetch(base+"/api/contact/",{method:"POST",headers:{"content-type":"application/json",origin:"https://example.com"},body:"{}"});assert.equal(wrong.status,403);
 const gh=await fetch(base+"/api/github/",{signal:AbortSignal.timeout(15000)});assert.equal(gh.status,200);const info=await gh.json();assert.ok(["live","cached","stale","unavailable"].includes(info.status));console.log("GitHub runtime state:",info.status);
 for(const m of home.matchAll(/(?:href|src)="(\/_next\/static\/[^"]+)"/g)){const r=await fetch(base+m[1]);assert.equal(r.status,200,m[1]);}
 const blog=await html("/blog/");assert.match(blog,/Thinking in systems/);
 for(const slug of ["grounding-rag-with-citations","repository-aware-engineering","testing-performance-changes"]){assert.match(await html("/blog/"+slug+"/"),/Draft/);}
 assert.match(await html("/lab/"),/Evidence-backed retrieval/);assert.match(await html("/card/"),/Save contact/);assert.match(await html("/privacy/"),/Optional analytics/);assert.match(await html("/insights/"),/Administrator token/);
 const vc=await fetch(base+"/api/card/vcard/");assert.equal(vc.status,200);assert.match(vc.headers.get("content-type"),/text\/vcard/);assert.match(await vc.text(),/BEGIN:VCARD/);
 const qr=await fetch(base+"/api/card/qr/");assert.equal(qr.status,200);assert.equal(Buffer.from(await qr.arrayBuffer()).subarray(0,8).toString("hex"),"89504e470d0a1a0a");
 assert.match(await (await fetch(base+"/robots.txt")).text(),/Disallow: \//);assert.equal((await fetch(base+"/sitemap.xml")).status,200);
 assert.deepEqual(await (await fetch(base+"/api/analytics/config/")).json(),{enabled:true});assert.equal((await fetch(base+"/api/analytics/")).status,401);
 const send=(body,origin=base)=>fetch(base+"/api/analytics/",{method:"POST",headers:{"content-type":"application/json",origin},body:JSON.stringify(body)});
 assert.equal((await send({path:"/card/"},"https://example.com")).status,403);
 assert.equal((await send({path:"/card/?secret=x"})).status,400);assert.equal((await send({path:"/card/",id:"x"})).status,400);assert.equal((await send({path:"x".repeat(600)})).status,413);assert.equal((await send({path:"/card/"})).status,202);
 const token="local-smoke-test-only-token-123456789";const stats=await fetch(base+"/api/analytics/",{headers:{Authorization:"Bearer "+token}});assert.equal(stats.status,200);assert.equal((await stats.json()).total,1);assert.ok(!home.includes(token));
 console.log("Verified Phase 4 blog, lab, business card downloads, draft robots, and protected analytics.");
 console.log("Verified production runtime: home, 7 case studies, recruiter/booking, PDF, 404, API configuration, cross-origin rejection and assets.");
}finally{if(child.exitCode===null){child.kill("SIGTERM");await once(child,"exit");}}
