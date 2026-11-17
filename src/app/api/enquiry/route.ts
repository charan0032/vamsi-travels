import {NextRequest,NextResponse} from "next/server";
export async function POST(request:NextRequest) {
 const data=await request.formData();
 const name=String(data.get("name")||"").trim();
 const phone=String(data.get("phone")||"").trim();
 const message=String(data.get("message")||"").trim();
 if(!name || name.length>100 || !/^[+0-9 ()-]{7,20}$/.test(phone) || !message || message.length>2000) {
  return new Response("Please go back and enter your name, a valid mobile number and your trip details.",{status:400,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});
 }
 const url=new URL("https://wa.me/918143413999");
 url.searchParams.set("text",`Hi Vamsi Travels, I would like a quote for a trip from Kakinada.\n\nName: ${name}\nMobile: ${phone}\nTrip: ${message}`);
 const response=NextResponse.redirect(url,303);
 response.headers.set("Cache-Control","no-store");
 return response;
}
