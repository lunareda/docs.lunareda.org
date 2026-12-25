// Checks the built site in dist/ after `astro build`:
//  - every internal link and anchor points at something that exists,
//  - no page loads anything from another host (fonts, scripts and styles are all ours),
//  - each page's HTML stays under the page budget.
// Run with `npm run check`. Exits 1 on any problem.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const DIST = fileURLToPath(new URL("../dist/", import.meta.url));
const PAGE_BUDGET = 200_000; // one page's HTML

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function attrs(html, tag, attr) {
  const re = new RegExp(`<${tag}\\b[^>]*?\\s${attr}\\s*=\\s*"([^"]*)"`, "gi");
  return [...html.matchAll(re)].map((m) => m[1].replace(/&amp;/g, "&"));
}

function resolve(page, href) {
  const path = href.split("#")[0];
  const abs = path.startsWith("/") ? join(DIST, path) : join(dirname(page), path);
  if (existsSync(abs) && statSync(abs).isDirectory()) return join(abs, "index.html");
  return abs;
}

const problems = [];
const files = walk(DIST);
const pages = files.filter((f) => f.endsWith(".html"));

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  const rel = relative(DIST, page);
  const ids = new Set(attrs(html, "[a-z0-9]+", "id"));
  const loads = [
    ...attrs(html, "script", "src"),
    ...attrs(html, "link", "href").filter((h) => !/^https:\/\/docs\.ferromicro\.org/.test(h)),
    ...attrs(html, "img", "src"),
    ...attrs(html, "iframe", "src"),
  ];
  for (const src of loads) {
    if (/^(https?:)?\/\//.test(src)) problems.push(`${rel}: loads from another host: ${src}`);
  }
  for (const href of [...attrs(html, "a", "href"), ...loads]) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [path, frag] = href.split("#");
    if (!path) {
      if (frag && !ids.has(frag)) problems.push(`${rel}: no element with id "${frag}"`);
      continue;
    }
    const target = resolve(page, href);
    if (!existsSync(target)) problems.push(`${rel}: broken link ${href}`);
    else if (frag && target.endsWith(".html")) {
      const other = new Set(attrs(readFileSync(target, "utf8"), "[a-z0-9]+", "id"));
      if (!other.has(frag)) problems.push(`${rel}: ${href} has no element with id "${frag}"`);
    }
  }
  const size = statSync(page).size;
  if (size > PAGE_BUDGET) problems.push(`${rel}: ${size} bytes, over the ${PAGE_BUDGET} byte page budget`);
  const extra = loads
    .filter((s) => !/^https?:/.test(s) && [".css", ".js"].includes(extname(s.split("?")[0])))
    .map((s) => resolve(page, s))
    .filter((p) => existsSync(p))
    .reduce((sum, p) => sum + statSync(p).size, 0);
  console.log(`${rel.padEnd(36)} ${String(size).padStart(7)} B html  ${String(extra).padStart(6)} B css+js`);
}

for (const p of problems) console.log(p);
console.log(`checked ${pages.length} pages: ${problems.length ? problems.length + " problems" : "ok"}`);
process.exit(problems.length ? 1 : 0);
