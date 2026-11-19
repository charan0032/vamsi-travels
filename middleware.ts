import { NextRequest, NextResponse } from "next/server";
import {primary, secondary, redirectSecondary, originForHost} from "./src/lib/site";
export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || request.nextUrl.host).toLowerCase();
  const bareHost = host.replace(/^www\./, "");
  const target = new URL(request.url);
  // Preserve links and search signals from the previous /packages route family.
  const legacyPackages = /^\/packages(?:\/|$)/.test(target.pathname);
  if (legacyPackages) {
    target.pathname = target.pathname.replace(/^\/packages(?=\/|$)/, "/tour-packages").replace(/\/+$/, "");
    // The previous category filter has no separate equivalent in the new hub.
    target.searchParams.delete("category");
  }
  if (redirectSecondary && bareHost === new URL(secondary).host && new URL(primary).host !== bareHost) {
    const origin = new URL(primary); target.protocol = origin.protocol; target.host = origin.host; target.port = origin.port;
    return NextResponse.redirect(target, 301);
  }
  if (host.startsWith("www.")) {
    target.host = bareHost; target.port = new URL(`http://${bareHost}`).port;
    if ([new URL(primary).host, new URL(secondary).host].includes(bareHost)) target.protocol = "https:";
    return NextResponse.redirect(target, 301);
  }
  if (legacyPackages) {
    const origin = new URL(originForHost(host));
    target.protocol = origin.protocol; target.host = origin.host; target.port = origin.port;
    return NextResponse.redirect(target, 301);
  }
  const headers = new Headers(request.headers);
  headers.set("x-site-origin", originForHost(host));
  return NextResponse.next({request: {headers}});
}
export const config = { matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"] };
