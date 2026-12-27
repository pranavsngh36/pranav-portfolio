import {createContactHandler,configured} from "@/lib/server/contact-handler";
export const runtime="nodejs";
export const maxDuration=30;
const config=()=>({provider:process.env.CONTACT_PROVIDER,serviceUrl:process.env.EMAIL_SERVICE_URL,serviceToken:process.env.EMAIL_SERVICE_TOKEN,formspreeId:process.env.FORMSPREE_FORM_ID,apiKey:process.env.RESEND_API_KEY,from:process.env.CONTACT_FROM,to:process.env.CONTACT_TO,origin:process.env.SITE_ORIGIN});
export const POST=createContactHandler(config);
export function GET(){return Response.json({enabled:configured(config())},{headers:{"Cache-Control":"no-store"}});}
