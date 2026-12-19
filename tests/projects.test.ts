import test from "node:test";
import assert from "node:assert/strict";
import {filterProjects,getProject,projects,filters} from "../lib/projects.ts";
import {profile} from "../lib/profile.ts";

test("seven unique portfolio case studies with route-safe slugs",()=>{
  assert.equal(projects.length,7);
  assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length);
  for(const p of projects) assert.match(p.slug,/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
});
test("all category filters correctly partition projects",()=>{
  assert.deepEqual(filterProjects("all"),projects);
  for(const f of filters.filter(f=>f.value!=="all")) {
    const results=filterProjects(f.value);assert.ok(results.length>0);
    assert.ok(results.every(p=>p.category===f.value));
    assert.equal(results.length,projects.filter(p=>p.category===f.value).length);
  }
  assert.equal(filterProjects("ai").length,4);
  assert.equal(filterProjects("web").length,2);
  assert.equal(filterProjects("tools").length,1);
});
test("every case study resolves and unknown slugs do not",()=>{
  for(const p of projects)assert.equal(getProject(p.slug),p);
  assert.equal(getProject("not-a-project"),undefined);
});
test("all project records have useful evidence and honest limitations",()=>{
  for(const p of projects){
    assert.ok(p.title.length>0&&p.summary.length>30&&p.challenge.length>30);
    assert.ok(p.approach.length>=2&&p.architecture.length>=3&&p.tech.length>0);
    assert.ok(p.verification.length>40&&p.limitations.length>40);
  }
});
test("external links use HTTPS, and ambiguous CV URLs are not advertised",()=>{
  for(const p of projects){for(const link of [p.repo,p.demo])if(link)assert.equal(new URL(link).protocol,"https:");}
  assert.equal(getProject("diabetes-prediction")?.repo,undefined);
  assert.equal(getProject("social-media-interface")?.repo,undefined);
  assert.equal(getProject("devpulse")?.repo,undefined);
  assert.equal(new URL(profile.github).hostname,"github.com");
  assert.equal(profile.resume,"/assets/Pranav-Singh-Resume.pdf");
});
test("DocuMind and DevPulse describe project limits",()=>{
  assert.match(getProject("documind-ai")!.limitations,/read-only/);
  assert.match(getProject("devpulse")!.limitations,/does not autonomously write code/);
});

test("both résumé formats and current DocuMind public demo are available",()=>{
 assert.equal(profile.resumeDocx,"/assets/Pranav-Singh-Resume.docx");
 const project=getProject("documind-ai")!;
 assert.equal(project.demo,"https://pranavsngh36.github.io/documind-ai/");
 assert.match(project.limitations,/does not accept uploads/);
 assert.match(project.verification,/20 held-out questions/);
});
