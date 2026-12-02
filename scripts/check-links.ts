import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();

interface LinkIssue {
  file: string;
  target: string;
  reason: string;
}

function collectFiles(extList: string[], dir = ROOT, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["node_modules", "dist", "scripts", "docs", "src"].includes(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectFiles(extList, full, out);
    else if (extList.some((ext) => entry.name.endsWith(ext))) out.push(full);
  }
  return out;
}

const htmlFiles = collectFiles([".html"]).sort();
const cssJsFiles = collectFiles([".css", ".js"]).sort();
const issues: LinkIssue[] = [];
const incomingLinks = new Map<string, number>();

for (const hf of htmlFiles) {
  const rel = path.relative(ROOT, hf).replace(/\\/g, "/");
  incomingLinks.set(rel, 0);
}

for (const file of htmlFiles) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const dir = path.dirname(file);

  // Extract href and src attributes (skip <link rel="canonical"> and og:url/content)
  const attrRegex = /<(?:a|link|script|img)\b[^>]*?\b(?:href|src)=["']([^"']+)["']/gi;
  for (const match of html.matchAll(attrRegex)) {
    const tag = match[0];
    const target = match[1].trim();

    if (/rel=["']canonical["']/i.test(tag)) continue;
    if (/^(https?:|mailto:|tel:|#|javascript:|data:)/i.test(target)) continue;

    if (target.startsWith("/")) {
      issues.push({ file: rel, target, reason: "Root-absolute '/' path is strictly forbidden (breaks file://)" });
      continue;
    }

    const cleanTarget = target.split("#")[0].split("?")[0];
    if (!cleanTarget) continue;

    const resolved = path.resolve(dir, cleanTarget);
    if (!fs.existsSync(resolved)) {
      issues.push({ file: rel, target, reason: `Target file does not exist (${path.relative(ROOT, resolved)})` });
      continue;
    }

    const resolvedRel = path.relative(ROOT, resolved).replace(/\\/g, "/");
    if (resolvedRel.endsWith(".html") && resolvedRel !== rel) {
      incomingLinks.set(resolvedRel, (incomingLinks.get(resolvedRel) ?? 0) + 1);
    }
  }
}

for (const assetFile of cssJsFiles) {
  const rel = path.relative(ROOT, assetFile).replace(/\\/g, "/");
  const content = fs.readFileSync(assetFile, "utf8");
  if (/url\(\s*['"]?\//i.test(content)) {
    issues.push({ file: rel, target: "url(/...)", reason: "Root-absolute '/' in CSS url() is forbidden" });
  }
}

// Check orphan pages (ignore 404.html)
const orphans: string[] = [];
for (const [page, count] of incomingLinks.entries()) {
  if (page === "404.html" || page === "index.html") continue;
  if (count === 0) orphans.push(page);
}
for (const o of orphans) {
  issues.push({ file: o, target: "incoming links = 0", reason: "Orphan page with zero incoming internal links" });
}

if (issues.length > 0) {
  console.error(`Link Check FAILED (${issues.length} issue(s)):`);
  for (const i of issues) console.error(`  ${i.file} -> ${i.target}: ${i.reason}`);
  process.exit(1);
}

console.log(`Link Check PASSED across ${htmlFiles.length} HTML files (0 broken links, 0 root-absolute paths, 0 orphan pages).`);
