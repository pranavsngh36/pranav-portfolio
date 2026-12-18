import {createGithubService} from "@/lib/server/github-service";
export const runtime="nodejs";
export const dynamic="force-dynamic";
const service=createGithubService();
export async function GET(){const result=await service(process.env.GITHUB_TOKEN);return Response.json(result,{headers:{"Cache-Control":result.status==="unavailable"?"no-store":"public, max-age=60, stale-while-revalidate=300"}});}
