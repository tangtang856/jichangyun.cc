import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DOMAIN = "https://jichangyun.cc";

interface AuditIssue {
  file: string;
  rule: string;
  detail: string;
}

function collectHtml(dir = ROOT, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["node_modules", "dist", "scripts", "docs", "src"].includes(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) collectHtml(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

function matchOne(html: string, regex: RegExp): string | null {
  const m = html.match(regex);
  return m ? m[1].trim() : null;
}

const files = collectHtml().sort();
const issues: AuditIssue[] = [];
const titles = new Map<string, string[]>();
const descriptions = new Map<string, string[]>();

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");

  const title = matchOne(html, /<title>([\s\S]*?)<\/title>/i);
  if (!title) {
    issues.push({ file: rel, rule: "Missing Title", detail: "<title> missing or empty" });
  } else {
    titles.set(title, [...(titles.get(title) ?? []), rel]);
  }

  const desc = matchOne(html, /<meta\s+name=["']description["']\s+content=["']([\s\S]*?)["']\s*\/?>/i);
  if (!desc) {
    issues.push({ file: rel, rule: "Missing Description", detail: "meta description missing or empty" });
  } else {
    descriptions.set(desc, [...(descriptions.get(desc) ?? []), rel]);
  }

  if (/^(?:airport|review)\/[^/]+\/index\.html$/i.test(rel)) {
    const kw = matchOne(html, /<meta\s+name=["']keywords["']\s+content=["']([\s\S]*?)["']\s*\/?>/i);
    if (!kw) {
      issues.push({ file: rel, rule: "Missing TDK Keywords", detail: "brand page meta keywords missing or empty" });
    }
  }

  const h1Matches = html.match(/<h1[\s>]/gi) ?? [];
  if (h1Matches.length !== 1) {
    issues.push({ file: rel, rule: "H1 Count", detail: `Expected 1 <h1>, found ${h1Matches.length}` });
  }

  const canonical = matchOne(html, /<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']\s*\/?>/i);
  const expectedCanonical = `${DOMAIN}/${rel}`;
  if (!canonical || canonical !== expectedCanonical) {
    issues.push({ file: rel, rule: "Canonical", detail: `Expected ${expectedCanonical}, got ${canonical}` });
  }

  const robots = matchOne(html, /<meta\s+name=["']robots["']\s+content=["']([^"']+)["']\s*\/?>/i);
  if (rel === "404.html") {
    if (!robots || !robots.toLowerCase().includes("noindex")) {
      issues.push({ file: rel, rule: "Robots", detail: `404.html must have noindex, got ${robots}` });
    }
  } else if (!robots || !robots.toLowerCase().includes("index")) {
    issues.push({ file: rel, rule: "Robots", detail: `Unexpected robots meta: ${robots}` });
  }

  const ldScripts = [...html.matchAll(/<script\s+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  for (const m of ldScripts) {
    try {
      JSON.parse(m[1]);
    } catch (e) {
      issues.push({ file: rel, rule: "JSON-LD Schema", detail: `Invalid JSON-LD: ${(e as Error).message}` });
    }
  }
}

for (const [t, list] of titles.entries()) {
  if (list.length > 1) {
    issues.push({ file: list.join(", "), rule: "Duplicate Title", detail: t });
  }
}

for (const [d, list] of descriptions.entries()) {
  if (list.length > 1) {
    issues.push({ file: list.join(", "), rule: "Duplicate Description", detail: d });
  }
}

// Check robots.txt and sitemaps
const robotsPath = path.join(ROOT, "robots.txt");
if (!fs.existsSync(robotsPath) || !fs.readFileSync(robotsPath, "utf8").includes(`${DOMAIN}/sitemap-index.xml`)) {
  issues.push({ file: "robots.txt", rule: "Robots.txt", detail: "Missing or invalid Sitemap directive" });
}

const sitemapPath = path.join(ROOT, "sitemap.xml");
const sitemapIndexPath = path.join(ROOT, "sitemap-index.xml");
if (!fs.existsSync(sitemapPath) || !fs.existsSync(sitemapIndexPath)) {
  issues.push({ file: "sitemap.xml", rule: "Sitemap", detail: "sitemap.xml or sitemap-index.xml missing" });
} else {
  const sm = fs.readFileSync(sitemapPath, "utf8");
  if (sm.includes("404.html") || sm.includes("localhost")) {
    issues.push({ file: "sitemap.xml", rule: "Sitemap", detail: "Contains 404.html or localhost" });
  }
  const locs = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  if (new Set(locs).size !== locs.length) {
    issues.push({ file: "sitemap.xml", rule: "Sitemap", detail: "Duplicate URLs in sitemap.xml" });
  }
}

if (issues.length > 0) {
  console.error(`SEO Audit FAILED (${issues.length} issue(s)):`);
  for (const i of issues) console.error(`  [${i.rule}] ${i.file}: ${i.detail}`);
  process.exit(1);
}

console.log(`SEO Audit PASSED across ${files.length} HTML pages.`);
