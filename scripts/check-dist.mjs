// Checks the finished pages in dist/: titles, descriptions, and that every internal link and file exists.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const files = readdirSync("dist", { recursive: true }).map(String);
const pages = files.filter((file) => file.endsWith(".html"));
const problems = [];
const seen = { title: new Map(), description: new Map() };
const exists = (path) => path === "/" || existsSync(`dist${path}`) && !/\/[^.]*$/.test(path) || existsSync(`dist${path}.html`);

for (const page of pages) {
  const html = readFileSync(`dist/${page}`, "utf8");
  const values = {
    title: html.match(/<title>([^<]+)<\/title>/)?.[1],
    description: html.match(/<meta name="description" content="([^"]+)"/)?.[1]
  };
  for (const [kind, value] of Object.entries(values)) {
    if (!value) problems.push(`${page}: no ${kind}`);
    else if (seen[kind].has(value)) problems.push(`${page}: same ${kind} as ${seen[kind].get(value)}`);
    else seen[kind].set(value, page);
  }
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${page}: needs exactly one h1`);
  if (/firebase|ALT:/.test(html)) problems.push(`${page}: leftover from the old site`);
  if (/<img(?![^>]*\salt)[^>]*>/.test(html)) problems.push(`${page}: image without alt`);

  const addresses = [
    ...[...html.matchAll(/\s(?:href|src|poster)="(\/[^"#?]*)/g)].map((match) => match[1]),
    ...[...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((match) => match[1].split(",").map((part) => part.trim().split(" ")[0]))
  ];
  for (const address of new Set(addresses)) {
    // The CV files are only on the server.
    if (!address.startsWith("/cv/") && !exists(address)) problems.push(`${page}: ${address} does not exist`);
  }
  for (const [, data] of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) JSON.parse(data);
}

for (const [, address] of readFileSync("dist/sitemap.xml", "utf8").matchAll(/<loc>https:\/\/nico\.kupfer\.es([^<]*)<\/loc>/g)) {
  if (!exists(address)) problems.push(`sitemap.xml: ${address} does not exist`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${pages.length} pages are fine.`);
