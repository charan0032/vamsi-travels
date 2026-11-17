import {readdir,writeFile} from "node:fs/promises";
import path from "node:path";
const root=path.resolve("src/app");
const routes=[];
async function walk(dir,segments=[]) {
 const entries=await readdir(dir,{withFileTypes:true});
 if(entries.some(e=>e.isFile() && /^page\.(tsx|ts|jsx|js)$/.test(e.name))) {
  const publicSegments=segments.filter(s=>!s.startsWith("("));
  if(!publicSegments.some(s=>s.includes("[") || s.startsWith("@") || s.startsWith("_"))) routes.push("/"+publicSegments.join("/"));
 }
 for(const entry of entries) if(entry.isDirectory() && !entry.name.startsWith("_") && !entry.name.startsWith("@")) await walk(path.join(dir,entry.name),[...segments,entry.name]);
}
await walk(root);
await writeFile("src/data/static-routes.ts", `// Generated automatically before dev/build. Do not edit.\nexport const staticRoutes = ${JSON.stringify([...new Set(routes)].sort(),null,2)} as const;\n`);
console.log(`Discovered ${routes.length} static App Router pages for the sitemap.`);
