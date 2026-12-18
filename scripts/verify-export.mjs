import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
const root=path.resolve("out");
const read=(p)=>fs.readFileSync(path.join(root,p),"utf8");
const home=read("index.html");
const slugs=["documind-ai","graph-community-detection","devpulse","text-categorization","diabetes-prediction","social-media-interface","sticky-notes"];
assert.match(home,/<h1[^>]*>Pranav Singh/);
for(const id of ["top","work","projects","education","skills","contact","main"])assert.ok(home.includes('id="'+id+'"'),id);
for(const slug of slugs){
 const dir="projects/"+slug+"/";
 assert.ok(home.includes('href="/'+dir+'"'),"missing gallery route "+slug);
 const html=read(dir+"index.html");
 assert.match(html,/The challenge/);
 assert.match(html,/Engineering approach/);
 assert.match(html,/Evidence &amp; verification/);
 assert.match(html,/Scope &amp; limitations/);
 assert.ok(html.includes('href="/#projects"'));
 assert.match(html,/<meta name="robots" content="noindex, nofollow"/);
}
const pdf=fs.readFileSync(path.join(root,"assets/Pranav-Singh-Resume.pdf"));
assert.equal(pdf.subarray(0,5).toString(),"%PDF-");
assert.ok(home.includes('href="/assets/Pranav-Singh-Resume.pdf"'));
assert.ok(home.includes('mailto:pranavsngh36@gmail.com'));
assert.ok(fs.existsSync(path.join(root,"404.html")));
assert.ok(!home.includes("9910587030"));
assert.ok(home.includes('name="robots" content="noindex, nofollow"'));
const pages=["index.html",...slugs.map(s=>"projects/"+s+"/index.html")];
for(const page of pages){
 const html=read(page);
 for(const match of html.matchAll(/(?:href|src)="(\/[^"#?]*)(?:[^"]*)"/g)){
   const href=match[1];if(href==="/")continue;
   const local=path.join(root,decodeURIComponent(href));
   assert.ok(fs.existsSync(local)||fs.existsSync(path.join(local,"index.html")),page+" references missing "+href);
 }
}
console.log("Verified static export: homepage, 7 case studies, 404, local assets, resume, contact, and draft indexing policy.");
