import {vCard} from "@/lib/card";
export function GET(){return new Response(vCard(),{headers:{"Content-Type":"text/vcard; charset=utf-8","Content-Disposition":"attachment; filename=Pranav-Singh.vcf","Cache-Control":"public, max-age=3600"}});}
