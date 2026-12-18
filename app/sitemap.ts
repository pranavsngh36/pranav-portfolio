import type {MetadataRoute} from "next";
import {canonicalOrigin,indexing} from "@/lib/seo";
import {projects} from "@/lib/projects";
export default function sitemap():MetadataRoute.Sitemap{return indexing()?["/","/blog/","/lab/","/card/","/recruiter/","/book/","/privacy/",...projects.map(p=>"/projects/"+p.slug+"/")].map(path=>({url:canonicalOrigin()+path})):[];}
