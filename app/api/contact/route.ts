import {createContactHandler,configured} from "@/lib/server/contact-handler";
export const runtime="nodejs";
const config=()=>({apiKey:process.env.RESEND_API_KEY,from:process.env.CONTACT_FROM,to:process.env.CONTACT_TO,origin:process.env.SITE_ORIGIN});
export const POST=createContactHandler(config);
export function GET(){return Response.json({enabled:configured(config())},{headers:{"Cache-Control":"no-store"}});}
