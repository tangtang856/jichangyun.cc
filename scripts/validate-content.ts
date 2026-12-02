import fs from "node:fs";
import path from "node:path";
import { airports } from "../src/data/airports.js";

const ROOT = process.cwd();

interface ContentIssue {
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

function stripTags(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const files = collectHtml().sort();
const issues: ContentIssue[] = [];

const forbiddenPatterns: { label: string; regex: RegExp }[] = [
  { label: "Unreplaced template variable", regex: /\{\{[^}]+\}\}/ },
  { label: "Localhost reference", regex: /\blocalhost\b|127\.0\.0\.1/i },
  { label: "Placeholder text", regex: /\b(lorem ipsum|TODO|FIXME)\b/i },
  { label: "Example domain", regex: /\bexample\.com\b/i }
];

for (const file of files) {
  const rel = path.relative(ROOT, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const text = stripTags(html);

  if (rel !== "404.html" && text.length < 300) {
    issues.push({ file: rel, rule: "Thin/Blank Page", detail: `Visible text only ${text.length} chars` });
  }

  for (const p of forbiddenPatterns) {
    if (p.regex.test(html)) {
      issues.push({ file: rel, rule: p.label, detail: `Matched ${p.regex}` });
    }
  }
}

// Verify src/data/airports.ts consistency with js/airports-data.js
const jsDataPath = path.join(ROOT, "js", "airports-data.js");
const jsData = fs.readFileSync(jsDataPath, "utf8");
for (const a of airports) {
  if (!jsData.includes(`"${a.slug}"`)) {
    issues.push({ file: "js/airports-data.js", rule: "Data Sync", detail: `Missing slug ${a.slug} from src/data/airports.ts` });
  }
  const profilePath = path.join(ROOT, "airport", a.slug, "index.html");
  const reviewPath = path.join(ROOT, "review", a.slug, "index.html");
  if (!fs.existsSync(profilePath)) {
    issues.push({ file: `airport/${a.slug}/index.html`, rule: "Missing Profile", detail: "Profile page missing" });
  }
  if (!fs.existsSync(reviewPath)) {
    issues.push({ file: `review/${a.slug}/index.html`, rule: "Missing Review", detail: "Review page missing" });
  }
}

// Verify keyword-map.csv target URLs exist locally
const kwPath = path.join(ROOT, "docs", "keyword-map.csv");
if (!fs.existsSync(kwPath)) {
  issues.push({ file: "docs/keyword-map.csv", rule: "Missing Keyword Map", detail: "File not found" });
} else {
  const lines = fs.readFileSync(kwPath, "utf8").trim().split(/\r?\n/).slice(1);
  for (const line of lines) {
    const m = line.match(/https:\/\/jichangyun\.cc\/([^,"]+)/);
    if (m) {
      const localTarget = path.join(ROOT, m[1]);
      if (!fs.existsSync(localTarget)) {
        issues.push({ file: "docs/keyword-map.csv", rule: "Invalid Target URL", detail: `${m[1]} not found` });
      }
    }
  }
}

if (issues.length > 0) {
  console.error(`Content Validation FAILED (${issues.length} issue(s)):`);
  for (const i of issues) console.error(`  [${i.rule}] ${i.file}: ${i.detail}`);
  process.exit(1);
}

console.log(`Content Validation PASSED across ${files.length} HTML files and ${airports.length} airport records.`);
