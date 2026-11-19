import assert from "node:assert/strict";
import http from "node:http";
const base = process.env.TEST_BASE_URL || "http://localhost:3000";
const independent = process.env.NEXT_PUBLIC_REDIRECT_SECONDARY_TO_PRIMARY === "false";
const primary = process.env.NEXT_PUBLIC_PRIMARY_DOMAIN || "https://kakinadatravels.in";
const secondary = process.env.NEXT_PUBLIC_SECONDARY_DOMAIN || "https://vamsitravels.in";
async function get(path, host = new URL(primary).host) {
 return new Promise((resolve,reject)=>{
  http.get(base+path,{headers:{host}},res=>{
   let body="";res.setEncoding("utf8");res.on("data",chunk=>body+=chunk);
   res.on("end",()=>resolve({status:res.statusCode,headers:new Headers(res.headers),text:async()=>body}));
  }).on("error",reject);
 });
}
const sitemap = await (await get("/sitemap.xml")).text();
const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert(paths.length >= 26);
assert(paths.includes("/services/car-rentals-kakinada"));
assert(paths.includes("/services/local-cabs-kakinada"));
assert.equal(new Set(paths).size,paths.length,"unique sitemap URLs");
assert(paths.includes("/services/self-drive-cars-kakinada"),"self-drive included");
assert(paths.includes("/services/tempo-traveller-rental-kakinada"),"group travel included");
for (const path of paths) {
 const response = await get(path);
 assert.equal(response.status, 200, path);
 const html = await response.text();
 const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
 assert.equal((markup.match(/<h1\b/g)||[]).length,1,`${path}: one h1`);
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/);
 assert(canonical, `${path}: canonical exists`);
 assert.equal(new URL(canonical[1]).href,new URL(path,primary).href,`${path}: canonical`);
 assert(!html.includes('content="noindex'), `${path}: indexing enabled`);
 assert(html.includes('property="og:title"'), `${path}: OG`);
 assert(html.includes('name="twitter:card"'), `${path}: Twitter`);
 assert(!html.includes("enable JavaScript to run"), `${path}: no SPA blocker`);
 const schema = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
 assert(schema.some(s => s["@graph"]?.some(n => n["@type"] === "TravelAgency")));
 if(path!=="/") assert(schema.some(s=>s["@graph"]?.some(n=>n["@type"]==="BreadcrumbList")),`${path}: breadcrumbs`);
 if(path==="/") for(const text of ["Toyota Innova Crysta","Kakinada to Bhadrachalam","Car Rentals &amp; Cabs","View details &amp; pricing"]) assert(markup.includes(text), `SSR: ${text}`);
}
for (const host of [new URL(secondary).host, "www."+new URL(secondary).host, "www."+new URL(primary).host]) {
 const res = await get("/services/airport-taxi-kakinada?from=a%20b&route=1&route=2",host);
 const bare = host.replace(/^www\./, "");
 if(independent && !host.startsWith("www.")) {
  assert.equal(res.status,200);
  assert((await res.text()).includes(`rel="canonical" href="${secondary}/services/airport-taxi-kakinada"`));
 } else {
  assert.equal(res.status,301,host);
  const origin = independent ? `https://${bare}` : primary;
  assert.equal(res.headers.get("location"),`${origin}/services/airport-taxi-kakinada?from=a%20b&route=1&route=2`);
 }
}
for (const [oldPath,newPath] of [
 ["/packages","/tour-packages"],
 ["/packages/","/tour-packages"],
 ["/packages?category=tourist","/tour-packages"],
 ["/packages/kakinada-to-antarvedi","/tour-packages/kakinada-to-antarvedi"],
 ["/packages/kakinada-to-araku?utm_source=old-link","/tour-packages/kakinada-to-araku?utm_source=old-link"]
]) {
 for(const host of [new URL(primary).host,"www."+new URL(primary).host]) {
  const response=await get(oldPath,host);
  assert.equal(response.status,301,oldPath);
  assert.equal(response.headers.get("location"),new URL(newPath,primary).href);
 }
}
assert.equal((await get("/lander")).status,404,"obsolete lander remains a real 404");
assert(!paths.includes("/lander"));
assert(!paths.some(path=>path.startsWith("/packages")));
assert.equal((await get("/services/not-a-real-service")).status,404);
assert.equal((await get("/tour-packages/not-a-real-package")).status,404);
assert((await (await get("/robots.txt")).text()).includes(`${primary}/sitemap.xml`));
assert.equal((await get("/manifest.webmanifest")).status,200);

const image=await get("/opengraph-image");
assert.equal(image.status,200);
assert(image.headers.get("content-type").includes("image/png"));
console.log(`Verified ${paths.length} HTML pages, metadata, JSON-LD, redirects, sitemap, robots, manifest and 404s (${independent ? "independent domains" : "primary domain"}).`);

async function postEnquiry(values) {
 const body=new URLSearchParams(values).toString();
 return new Promise((resolve,reject)=>{
  const req=http.request(base+"/api/enquiry",{method:"POST",headers:{"content-type":"application/x-www-form-urlencoded","content-length":Buffer.byteLength(body)}},res=>{
   res.resume();res.on("end",()=>resolve({status:res.statusCode,location:res.headers.location}));
  });req.on("error",reject);req.end(body);
 });
}
const enquiry=await postEnquiry({name:"Verification example",phone:"9000000000",message:"Kakinada airport transfer & family trip"});
assert.equal(enquiry.status,303);
const whatsapp=new URL(enquiry.location);
assert.equal(whatsapp.origin,"https://wa.me");
assert(whatsapp.searchParams.get("text").includes("Kakinada airport transfer & family trip"));
assert.equal((await postEnquiry({name:"",phone:"invalid",message:""})).status,400);
console.log("Verified server-handled enquiry validation and WhatsApp compose redirect; no messages sent.");
