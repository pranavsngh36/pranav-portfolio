const companies={
 cision:{name:"Cision",src:"/assets/companies/cision.png",mark:"C"},
 money:{name:"My Money Mantra",src:"/assets/companies/mymoneymantra.png",mark:"MMM"},
 tracxn:{name:"Tracxn Technologies",src:"/assets/companies/tracxn.png",mark:"T"},
 seven:{name:"7itians",src:null,mark:"7itians"}
} as const;
export function CompanyLogo({company}:{company:keyof typeof companies}){
 const item=companies[company];
 return <span className={"company-icon company-logo "+company} title={item.src?item.name:item.name+" — text monogram"} aria-hidden="true">
 {item.src?<img src={item.src} alt="" width={64} height={48} loading="lazy" decoding="async"/>:<span className="company-logo-fallback">{item.mark}</span>}
 </span>
}
