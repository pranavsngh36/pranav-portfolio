import {analyticsEnabled} from "@/lib/analytics";
export const dynamic="force-dynamic";
export function GET(){return Response.json({enabled:analyticsEnabled()},{headers:{"Cache-Control":"no-store"}});}
