import test from "node:test";
import assert from "node:assert/strict";
import {validateContact,composeContact,buildEmailDraft} from "../lib/contact.ts";
import {createContactHandler,configured,selectedProvider,sendContact,sendFormspree,sendResend,sendMicroservice} from "../lib/server/contact-handler.ts";
import {createLimiter} from "../lib/server/rate-limit.ts";
import {createGithubService,normalizeGithub} from "../lib/server/github-service.ts";
import {safeBookingUrl} from "../lib/booking.ts";
import {searchCommands} from "../lib/commands.ts";
const example={kind:"message",name:"Jane Smith",email:"jane@example.com",company:"Example",message:"I would like to discuss engineering opportunities.",website:""};
const conf={apiKey:"mock-key",from:"Portfolio <hello@example.com>",to:"owner@example.com",origin:"https://portfolio.example"};
const req=(body:unknown,origin="https://portfolio.example",type="application/json")=>new Request("https://portfolio.example/api/contact/",{method:"POST",headers:{Origin:origin,"Content-Type":type},body:JSON.stringify(body)});
test("contact validation and plain-text email",()=>{const v=validateContact(example);assert.ok(v.ok);assert.match(composeContact(v.data).text,/jane@example.com/);assert.match(buildEmailDraft(v.data,"owner@example.com"),/^mailto:owner@example.com\?subject=/);});
test("reject invalid payloads, injection, oversized fields, and honeypot",()=>{for(const bad of [null,[],{...example,email:"invalid"},{...example,email:"x@example.com\r\nBCC:a@b.com"},{...example,name:"a".repeat(101)},{...example,message:"short"},{...example,website:"bot"},{...example,kind:"unknown"}])assert.equal(validateContact(bad).ok,false);});
test("booking uses future ISO UTC and valid timezone, no false reservations",()=>{const now=Date.parse("2026-12-19T00:00:00Z"),data={...example,kind:"interview",requestedAt:"2026-12-20T10:00:00.000Z",timezone:"Asia/Kolkata"};const r=validateContact(data,now);assert.ok(r.ok);assert.match(composeContact(r.data).text,/not a confirmed booking/);for(const b of [{...data,requestedAt:"2026-12-18T00:00:00Z"},{...data,timezone:"bad"},{...data,requestedAt:"2027-05-01T00:00:00Z"},{...data,requestedAt:"2026-12-40T00:00:00Z"}])assert.equal(validateContact(b,now).ok,false);});
test("contact handler enforces origin, JSON, validation, configuration and size",async()=>{let sent=0;const h=createContactHandler(()=>conf,async()=>{sent++},()=>true);assert.equal((await h(req(example,"https://evil.example"))).status,403);assert.equal((await h(req(example,conf.origin,"text/plain"))).status,415);assert.equal((await h(req({...example,message:"x".repeat(17000)}))).status,413);assert.equal((await h(req({...example,website:"spam"}))).status,400);assert.equal((await createContactHandler(()=>({origin:conf.origin}))(req(example))).status,503);assert.equal(sent,0);assert.equal((await h(req(example))).status,200);assert.equal(sent,1);});
test("delivery failures never claim success and rate limiting blocks send",async()=>{assert.equal((await createContactHandler(()=>conf,async()=>{throw Error("test")},()=>true)(req(example))).status,502);assert.equal((await createContactHandler(()=>conf,async()=>{assert.fail()},()=>false)(req(example))).status,429);});
test("provider adapter uses fixed configured recipient and requires acknowledgement",async()=>{const d=validateContact(example);assert.ok(d.ok);const mock:typeof fetch=async (url,init)=>{assert.equal(url,"https://api.resend.com/emails");let p=JSON.parse(String(init?.body));assert.deepEqual(p.to,[conf.to]);assert.equal(p.reply_to,example.email);assert.equal(p.from,conf.from);return Response.json({id:"mock-id"});};await sendResend(conf,d.data,mock);await assert.rejects(sendResend(conf,d.data,async()=>Response.json({error:"invalid"},{status:401})));await assert.rejects(sendResend(conf,d.data,async()=>Response.json({})));});
test("rate limiter expires and separates keys",()=>{let t=0;const can=createLimiter(2,100,()=>t);assert.ok(can("a"));assert.ok(can("a"));assert.equal(can("a"),false);assert.ok(can("b"));t=100;assert.ok(can("a"));});
const user={login:"pranavsngh36",public_repos:11,followers:1};
const repo={name:"documind-ai",private:false,fork:false,owner:{login:"pranavsngh36"},updated_at:"2026-12-19T00:00:00Z",language:"Python",description:"Sample fixture",stargazers_count:2};
const event={id:"1",public:true,type:"PushEvent",repo:{name:"pranavsngh36/documind-ai"},created_at:"2026-12-19T00:00:00Z"};
test("GitHub response filters private, forked, invalid and unknown data",()=>{let x=normalizeGithub(user,[repo,{...repo,private:true},{...repo,fork:true},{...repo,name:"../bad"}],[event,{...event,public:false},{...event,type:"Unknown"}]);assert.equal(x.repos.length,1);assert.equal(x.activity.length,1);assert.equal(x.repos[0].url,"https://github.com/pranavsngh36/documind-ai");assert.throws(()=>normalizeGithub({},[],[]));});
test("GitHub service caches, deduplicates and serves honest stale fallback",async()=>{let now=1000,calls=0,fail=false;const service=createGithubService(async url=>{calls++;if(fail)return Response.json({},{status:429});return Response.json(String(url).includes("/repos?")?[repo]:String(url).includes("/events/")?[event]:user);},()=>now,100);const a=await Promise.all([service(),service()]);assert.equal(a[0].status,"live");assert.equal(calls,3);assert.equal((await service()).status,"cached");now+=101;fail=true;assert.equal((await service()).status,"stale");assert.equal(calls,6);assert.equal((await service()).status,"stale");assert.equal(calls,6);});
test("GitHub unavailable does not invent values",async()=>{const service=createGithubService(async()=>Response.json({}, {status:403}));assert.equal((await service()).status,"unavailable");});
test("booking provider URL restricts to HTTPS, no credentials",()=>{assert.equal(safeBookingUrl("https://calendar.example/book"),"https://calendar.example/book");for(const x of ["javascript:alert(1)","http://example.com","https://a:b@example.com",undefined])assert.equal(safeBookingUrl(x),null);});
test("palette search works across multiword labels and case studies",()=>{assert.equal(searchCommands("documind ai")[0].href,"/projects/documind-ai/");assert.ok(searchCommands("recruiter").some(x=>x.href==="/recruiter/"));assert.equal(searchCommands("zzzzzz").length,0);});

const formspree={provider:"formspree",formspreeId:"mockform123",origin:conf.origin};
test("provider selection validates Formspree IDs and preserves Resend configuration",()=>{
 assert.equal(selectedProvider(conf),"resend");
 assert.equal(selectedProvider({...conf,formspreeId:formspree.formspreeId}),"formspree");
 assert.equal(selectedProvider({...conf,...formspree,provider:"resend"}),"resend");
 assert.equal(selectedProvider({...conf,provider:"formspree"}),null);
 assert.equal(configured(formspree),true);
 for(const id of ["","../abc","https://formspree.io/f/abc","abc?query","abc/def","a".repeat(65)])assert.equal(configured({...conf,...formspree,formspreeId:id}),false);
 assert.equal(configured({...conf,provider:"unknown"}),false);
});
test("Formspree forwards only approved fields, uses the fixed HTTPS endpoint and preserves Reply-To",async()=>{
 const d=validateContact({...example,to:"attacker@example.com",subject:"spoofed",_next:"https://evil.example"});assert.ok(d.ok);
 let calls=0;
 await sendContact({...conf,...formspree},d.data,async(url,init)=>{
  calls++;assert.equal(url,"https://formspree.io/f/mockform123");
  assert.equal(init?.method,"POST");assert.equal(init?.redirect,"error");assert.ok(init?.signal);
  assert.equal(new Headers(init?.headers).get("accept"),"application/json");
  const payload=JSON.parse(String(init?.body));assert.deepEqual(Object.keys(payload).sort(),["email","message","name","subject"]);
  assert.equal(payload.email,example.email);assert.equal(payload.subject,"Portfolio enquiry");assert.match(payload.message,/Example/);
  return Response.json({ok:true,next:"https://formspree.io/thanks"});
 });assert.equal(calls,1);
});
test("Formspree interview requests contain preferred UTC time and timezone",async()=>{
 const v=validateContact({...example,kind:"interview",requestedAt:"2026-12-20T10:00:00.000Z",timezone:"Asia/Kolkata"},Date.parse("2026-12-19T00:00:00Z"));assert.ok(v.ok);
 await sendFormspree(formspree,v.data,async(_url,init)=>{
  const p=JSON.parse(String(init?.body));assert.equal(p.subject,"Portfolio interview request");assert.match(p.message,/Asia\/Kolkata/);assert.match(p.message,/2026-12-20T10:00:00.000Z/);assert.match(p.message,/not a confirmed booking/);return Response.json({ok:true});
 });
});
test("Formspree rejects invalid configuration and failures without switching providers",async()=>{
 const d=validateContact(example);assert.ok(d.ok);
 await assert.rejects(sendFormspree({...formspree,formspreeId:"../bad"},d.data,async()=>assert.fail("Unexpected request")));
 for(const makeResponse of [()=>Response.json({ok:false}),()=>Response.json({}),()=>Response.json({ok:true},{status:429}),()=>Response.json({error:"unavailable"},{status:503}),()=>new Response("<html>error</html>"),()=>Response.json({ok:true},{status:302})]){
  let calls=0;await assert.rejects(sendContact({...conf,...formspree},d.data,async()=>{calls++;return makeResponse();}));assert.equal(calls,1);
 }
 await assert.rejects(sendContact(formspree,d.data,async()=>{throw new Error("network timeout")}));
});
test("Formspree handler accepts valid submissions and preserves generic error fallback",async()=>{
 const send=(c:typeof formspree,v:Parameters<typeof sendFormspree>[1])=>sendFormspree(c,v,async()=>Response.json({ok:true}));
 const h=createContactHandler(()=>formspree,(c,v)=>send({...formspree,...c},v),()=>true);
 const response=await h(req(example));assert.equal(response.status,200);assert.match((await response.json()).message,/Inbox delivery is not guaranteed/);
 const failure=await createContactHandler(()=>formspree,(c,v)=>sendFormspree(c,v,async()=>Response.json({errors:[{message:"private provider details"}]},{status:422})),()=>true)(req(example));assert.equal(failure.status,502);assert.doesNotMatch(await failure.text(),/private provider details/);
});

const micro={provider:"microservice",serviceUrl:"https://email.example",serviceToken:"a".repeat(64),origin:conf.origin};
test("notification service configuration rejects unsafe origins and short tokens",()=>{
 assert.equal(selectedProvider(micro),"microservice");
 for(const serviceUrl of ["http://email.example","https://user:pass@email.example","https://email.example/other","https://email.example/?x=1","https://email.example/#fragment"])assert.equal(configured({...micro,serviceUrl}),false);
 assert.equal(configured({...micro,serviceToken:"short"}),false);
});
test("notification service authenticates and forwards approved contact fields",async()=>{
 const d=validateContact({...example,to:"bad@example.com"});assert.ok(d.ok);
 await sendContact(micro,d.data,async(url,init)=>{
  assert.equal(url,"https://email.example/api/v1/contact");assert.equal(new Headers(init?.headers).get("authorization"),"Bearer "+micro.serviceToken);assert.equal(init?.redirect,"error");
  assert.deepEqual(JSON.parse(String(init?.body)),{kind:"message",name:example.name,email:example.email,company:example.company,message:example.message});
  return Response.json({ok:true,requestId:"mock"});
 });
});
test("notification service preserves interview fields and fails closed",async()=>{
 const d=validateContact({...example,kind:"interview",requestedAt:"2026-12-20T10:00:00.000Z",timezone:"Asia/Kolkata"},Date.parse("2026-12-19T00:00:00Z"));assert.ok(d.ok);
 await sendMicroservice(micro,d.data,async(url,init)=>{assert.equal(url,"https://email.example/api/v1/interview");assert.equal(JSON.parse(String(init?.body)).timezone,"Asia/Kolkata");return Response.json({ok:true,requestId:"mock"});});
 for(const r of [Response.json({ok:false}),Response.json({ok:true}),Response.json({ok:true,requestId:"id"},{status:502})]){let calls=0;await assert.rejects(sendContact({...conf,...micro},d.data,async()=>{calls++;return r;}));assert.equal(calls,1);}
});
