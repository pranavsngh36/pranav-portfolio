import QRCode from "qrcode";
import {vCard} from "@/lib/card";
export const runtime="nodejs";
export async function GET(){const png=await QRCode.toBuffer(vCard(),{width:384,margin:4,errorCorrectionLevel:"M"});return new Response(new Uint8Array(png),{headers:{"Content-Type":"image/png","Cache-Control":"public, max-age=3600"}});}
