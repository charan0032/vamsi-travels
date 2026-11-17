import { NextRequest, NextResponse } from "next/server";
import {primary, secondary, redirectSecondary, originForHost} from "./src/lib/site";
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || request.nextUrl.host).toLowerCase();
  const bareHost = host.replace(/^www\./, "");
  const target = new URL(request.url);
  if (redirectSecondary && bareHost === new URL(secondary).host && new URL(primary).host !== bareHost) {
    const origin = new URL(primary); target.protocol = origin.protocol; target.host = origin.host; target.port = origin.port;
    return NextResponse.redirect(target, 301);
  }
  if (host.startsWith("www.")) {
    target.host = bareHost; target.port = new URL(`http://${bareHost}`).port;
    if ([new URL(primary).host, new URL(secondary).host].includes(bareHost)) target.protocol = "https:";
    return NextResponse.redirect(target, 301);
  }
  const headers = new Headers(request.headers);
  headers.set("x-site-origin", originForHost(host));
  return NextResponse.next({request: {headers}});
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
