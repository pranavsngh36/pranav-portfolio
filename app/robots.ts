import type {MetadataRoute} from "next";
import {canonicalOrigin,indexing} from "@/lib/seo";
export default function robots():MetadataRoute.Robots{return indexing()?{rules:{userAgent:"*",allow:"/",disallow:["/api/","/insights/"]},sitemap:canonicalOrigin()+"/sitemap.xml"}:{rules:{userAgent:"*",disallow:"/"}};}
