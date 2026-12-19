export type Category = "ai"|"web"|"tools";
export type Project = {
  slug:string; title:string; category:Category; label:string; date:string;
  summary:string; tech:readonly string[]; status:string; challenge:string;
  approach:readonly string[]; architecture:readonly string[]; verification:string;
  limitations:string; repo?:string; demo?:string; featured?:boolean; art?:"doc"|"graph";
};
export const projects: readonly Project[] = [
  {
    slug:"documind-ai", title:"DocuMind AI", category:"ai", label:"AI / ML", date:"Live demo",
    summary:"Intelligent document research and RAG platform with hybrid retrieval, reciprocal rank fusion, reranking and grounded page-level citations. Explore a live, read-only benchmark demo.",
    tech:["Next.js","FastAPI","PostgreSQL","pgvector","Redis","RAG"], featured:true, art:"doc",
    status:"Live read-only demo · Full application runnable locally",
    challenge:"Make searching long PDF and text documents more reliable by connecting answers to verifiable passages rather than presenting unsupported claims.",
    approach:["Queue PDF/TXT ingestion, extract pages, chunk text and persist vectors with page and character offsets.","Retrieve chunks only from explicitly selected ready documents, with a conservative extractive baseline and optional OpenAI adapters.","Verify each answer quote against its cited page, show source text and abstain when evidence is weak.","Persist conversations and integrate document management with a citation viewer.","Combine vector and keyword retrieval, reciprocal rank fusion and configurable reranking; compare baseline and advanced retrieval using a reproducible evaluation harness."],
    architecture:["PDF / TXT upload","FastAPI ingestion queue","Redis + worker","PostgreSQL / pgvector","Retrieval & quote validation","Next.js research workspace"],
    verification:"The public benchmark replay presents recorded results for 20 held-out questions, evaluation metrics, source citations and baseline versus advanced retrieval comparisons. The full application is separately runnable locally.",
    limitations:"The public demo is static and read-only: it replays recorded evaluations and does not accept uploads, invoke live AI models or store visitor documents. Citation provenance alone does not establish answer accuracy. The full application runs locally.",
    repo:"https://github.com/pranavsngh36/documind-ai",demo:"https://pranavsngh36.github.io/documind-ai/"
  },
  {
    slug:"graph-community-detection",title:"Graph Community Detection",category:"ai",label:"AI / ML",date:"Jan 2025",
    summary:"Explored communities and their evolution using static and temporal analysis of the CollegeMsg dataset.",tech:["Python","Clustering","Graph analytics"],featured:true,art:"graph",
    status:"Academic project · Cardiff University",
    challenge:"Identify groups of interacting users and understand how network structure changes over time.",
    approach:["Use the publicly available temporal CollegeMsg messaging dataset.","Analyse the network as a static graph and across time windows.","Compare community structure through clustering and graph analysis."],
    architecture:["CollegeMsg dataset","Graph construction","Static / temporal analysis","Community detection","Interpretation"],
    verification:"The project description and repository hyperlink come from the supplied CV. No numerical accuracy or performance results were independently available.",
    limitations:"The portfolio illustration is explanatory rather than an actual research result. Repository availability and method details should be confirmed before launch.",
    repo:"https://github.com/pranavsngh36/Graph_Community_Detection"
  },
  {
    slug:"devpulse",title:"DevPulse",category:"tools",label:"Developer tool",date:"Version 2",
    summary:"A deterministic repository-aware planner that prioritises engineering tasks and creates actionable GitHub issues for human review.",
    tech:["Python","GitHub Actions","GitHub API","CI/CD"],
    status:"Personal project · Version 2",
    challenge:"Turn repository maintenance signals into meaningful, reviewable engineering tasks without generating artificial coding activity.",
    approach:["Inspect a bounded repository inventory for maintenance signals and potential test gaps.","Rank findings with stable IDs; prevent repeating issued tasks.","Create at most one actionable open task at a time, with acceptance criteria.","Use repository-scoped GitHub Actions authentication; keep local preview and reporting modes read-only."],
    architecture:["Scheduled GitHub Action","Tests + repository scan","Rank & deduplicate","Issue history","One actionable issue","Human implementation / review"],
    verification:"The retained Version 2 README describes 19 unit tests and a deterministic repository scanner with bounded reads and curated task fallback. These are documented project properties, not results of a fresh run in this portfolio.",
    limitations:"Findings are review candidates, not proven test coverage gaps or vulnerabilities. The tool does not autonomously write code or fabricate contributions. The live repository link has not been independently confirmed."
  },
  {
    slug:"text-categorization",title:"Text Categorization",category:"ai",label:"AI / ML",date:"Jul 2024",
    summary:"Compared CNN, RNN and classical machine-learning models for text classification, using Bayesian optimisation.",tech:["NLP","Deep learning","Bayesian optimisation"],
    status:"Academic project",
    challenge:"Investigate approaches for assigning documents to predefined text categories.",
    approach:["Evaluate recurrent and convolutional neural-network approaches alongside classical models.","Explore model configuration with Bayesian optimisation.","Compare the approaches using the project’s evaluation setup."],
    architecture:["Text dataset","Text preprocessing","Classical / neural models","Hyperparameter search","Model evaluation"],
    verification:"Model families and optimisation approach are listed in the supplied CV. Scores and dataset details have not been independently established.",
    limitations:"No accuracy, F1 score or production deployment claim is included.",
    repo:"https://github.com/pranavsngh36/Text_Categorisation_Model"
  },
  {
    slug:"diabetes-prediction",title:"Diabetes Prediction Model",category:"ai",label:"AI / ML",date:"Jun 2024",
    summary:"Academic feedforward neural-network experiment using the Pima Indians Diabetes dataset.",tech:["Python","Neural networks"],status:"Academic experiment",
    challenge:"Explore binary classification using a structured diabetes research dataset.",
    approach:["Use the Pima Indians Diabetes dataset as the academic input.","Develop a feedforward neural network for classification.","Consider model behaviour as a learning experiment, not a clinical tool."],
    architecture:["Tabular data","Model input","Feedforward network","Binary classification","Academic evaluation"],
    verification:"The project and dataset are identified in the supplied CV. No performance metrics have been verified.",
    limitations:"This is not a medical diagnostic tool. An inconsistent repository name in the CV was withheld until confirmed."
  },
  {
    slug:"social-media-interface",title:"Social Media Interface",category:"web",label:"Web application",date:"Oct 2022",
    summary:"Interactive social interface using React, Material UI, HTML, CSS and a placeholder API.",tech:["React","Material UI","HTML","CSS"],status:"Personal project",
    challenge:"Practise frontend interaction and API-backed UI composition in a social-feed-style application.",
    approach:["Build the interface with reusable React components and Material UI.","Use the placeholder API as a data source.","Implement corresponding presentation with HTML and CSS."],
    architecture:["Placeholder API","React components","Material UI","Responsive interface"],
    verification:"Technologies and project scope are documented in the supplied CV; no live demo or usability results were verified.",
    limitations:"This case describes the original educational implementation. An inconsistent repository name was withheld pending confirmation."
  },
  {
    slug:"sticky-notes",title:"Sticky Notes",category:"web",label:"Web application",date:"Jul 2022",
    summary:"A lightweight productivity application for organising tasks and personal notes.",tech:["Web development"],status:"Personal project",
    challenge:"Offer a simple browser interface for organising personal notes and tasks.",
    approach:["Create a focused note-taking interface.","Keep the workflow lightweight and easy to understand."],
    architecture:["User input","Note interface","Task / note organisation"],
    verification:"The CV includes the project description and original demo hyperlink.",
    limitations:"Storage and persistence behaviour, framework details and demo availability have not been independently verified.",
    demo:"https://pranavsngh36.github.io/js-mini2/"
  }
] as const;
export const filters = [{value:"all",label:"All projects"},{value:"ai",label:"AI / ML"},{value:"web",label:"Web applications"},{value:"tools",label:"Developer tools"}] as const;
export type Filter = typeof filters[number]["value"];
export function filterProjects(filter:Filter):readonly Project[]{return filter==="all"?projects:projects.filter(p=>p.category===filter);}
export function getProject(slug:string):Project|undefined{return projects.find(p=>p.slug===slug);}
