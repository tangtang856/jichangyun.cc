import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const DOMAIN = "https://jichangyun.cc";

const STATIC_DIRS = [
  "css",
  "js",
  "assets",
  "recommend",
  "ranking",
  "airport",
  "review",
  "compare",
  "guides",
  "blog",
  "glossary",
  "about",
  "contact",
  "editorial-policy",
  "privacy-policy",
  "disclaimer"
];

const STATIC_ROOT_FILES = [
  "index.html",
  "404.html",
  "robots.txt",
  "_headers",
  "a7f9c4e2b81d4f6a9c3e5b7d1a2f8e4c.txt"
];

function collectHtmlFiles(dir, base = ROOT, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["node_modules", "dist", "scripts", "docs", "src"].includes(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectHtmlFiles(full, base, out);
    } else if (entry.name.endsWith(".html")) {
      const rel = path.relative(base, full).replace(/\\/g, "/");
      out.push({ full, rel });
    }
  }
  return out;
}

function generateSitemaps() {
  const htmlFiles = collectHtmlFiles(ROOT).sort((a, b) => a.rel.localeCompare(b.rel));
  const indexable = [];

  for (const file of htmlFiles) {
    if (file.rel === "404.html") continue;
    const content = fs.readFileSync(file.full, "utf8");
    if (/<meta\s+name=["']robots["'][^>]*noindex/i.test(content)) continue;
    const stat = fs.statSync(file.full);
    const lastmod = stat.mtime.toISOString().slice(0, 10);
    indexable.push({
      loc: `${DOMAIN}/${file.rel}`,
      lastmod
    });
  }

  const latestDate = indexable.reduce((max, item) => (item.lastmod > max ? item.lastmod : max), new Date().toISOString().slice(0, 10));

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...indexable.map(
      (item) =>
        `  <url>\n    <loc>${item.loc}</loc>\n    <lastmod>${item.lastmod}</lastmod>\n  </url>`
    ),
    "</urlset>",
    ""
  ].join("\n");

  const sitemapIndexXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    `  <sitemap>\n    <loc>${DOMAIN}/sitemap.xml</loc>\n    <lastmod>${latestDate}</lastmod>\n  </sitemap>`,
    "</sitemapindex>",
    ""
  ].join("\n");

  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndexXml, "utf8");
  return indexable.length;
}

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const item of fs.readdirSync(src)) {
      copyRecursive(path.join(src, item), path.join(dest, item));
    }
  } else {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(src, dest);
  }
}

const urlCount = generateSitemaps();

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const dir of STATIC_DIRS) {
  copyRecursive(path.join(ROOT, dir), path.join(DIST, dir));
}

for (const file of [...STATIC_ROOT_FILES, "sitemap.xml", "sitemap-index.xml"]) {
  copyRecursive(path.join(ROOT, file), path.join(DIST, file));
}

console.log(`Build complete: ${urlCount} indexable URLs in sitemap.xml; dist/ ready for Cloudflare Pages.`);
