import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const HOST = "jichangyun.cc";
const BASE_URL = `https://${HOST}`;
const DEFAULT_KEY = "a7f9c4e2b81d4f6a9c3e5b7d1a2f8e4c";
const STATE_FILE = path.join(ROOT, ".indexnow-state.json");
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

interface StateMap {
  [relPath: string]: string;
}

function getKey(): string {
  return process.env.INDEXNOW_KEY?.trim() || DEFAULT_KEY;
}

function verifyKeyFile(key: string): boolean {
  const keyFile = path.join(ROOT, `${key}.txt`);
  if (!fs.existsSync(keyFile)) {
    console.error(`[IndexNow] Key file missing: ${keyFile}`);
    return false;
  }
  const content = fs.readFileSync(keyFile, "utf8").trim();
  if (content !== key) {
    console.error(`[IndexNow] Key file content mismatch. Expected "${key}", got "${content}".`);
    return false;
  }
  console.log(`[IndexNow] Key file verified: ${key}.txt -> ${BASE_URL}/${key}.txt`);
  return true;
}

function collectIndexableFiles(dir = ROOT, out: { rel: string; hash: string }[] = []): { rel: string; hash: string }[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || ["node_modules", "dist", "scripts", "docs", "src"].includes(entry.name)) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectIndexableFiles(full, out);
    } else if (entry.name.endsWith(".html") && entry.name !== "404.html") {
      const content = fs.readFileSync(full, "utf8");
      if (/<meta\s+name=["']robots["'][^>]*noindex/i.test(content)) continue;
      const hash = crypto.createHash("sha256").update(content).digest("hex");
      const rel = path.relative(ROOT, full).replace(/\\/g, "/");
      out.push({ rel, hash });
    }
  }
  return out;
}

function loadState(): StateMap {
  if (!fs.existsSync(STATE_FILE)) return {};
  try {
    return JSON.parse(fs.readFileSync(STATE_FILE, "utf8")) as StateMap;
  } catch {
    return {};
  }
}

function saveState(files: { rel: string; hash: string }[]): void {
  const map: StateMap = {};
  for (const f of files) map[f.rel] = f.hash;
  fs.writeFileSync(STATE_FILE, JSON.stringify(map, null, 2), "utf8");
}

async function submitWithRetry(key: string, urlList: string[], dryRun: boolean): Promise<boolean> {
  if (urlList.length === 0) {
    console.log("[IndexNow] No new or updated URLs to submit.");
    return true;
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `${BASE_URL}/${key}.txt`,
    urlList
  };

  console.log(`[IndexNow] Preparing submission for ${urlList.length} URL(s):`);
  for (const u of urlList) console.log(`  - ${u}`);

  if (dryRun) {
    console.log("[IndexNow] Dry-run enabled. Payload validated; no HTTP request sent.");
    return true;
  }

  const maxAttempts = 3;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const res = await fetch(INDEXNOW_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const bodyText = await res.text();
      console.log(`[IndexNow] Attempt ${attempt}/${maxAttempts} HTTP ${res.status} ${res.statusText}`);
      if (bodyText) console.log(`[IndexNow] Response body: ${bodyText}`);

      if (res.status === 200 || res.status === 202) {
        console.log(
          "[IndexNow] Submission accepted by IndexNow endpoint. Note: HTTP 200/202 indicates receipt only, not guaranteed Bing indexing."
        );
        return true;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        console.error("[IndexNow] Client error returned; aborting retries.");
        return false;
      }
    } catch (err) {
      console.error(`[IndexNow] Attempt ${attempt}/${maxAttempts} network error:`, err);
    }
    if (attempt < maxAttempts) {
      const delayMs = attempt * 1500;
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return false;
}

async function main() {
  const args = process.argv.slice(2);
  const key = getKey();
  const dryRun = args.includes("--dry-run");
  const verifyOnly = args.includes("--verify-key");
  const submitAll = args.includes("--all");

  if (!verifyKeyFile(key)) {
    process.exit(1);
  }
  if (verifyOnly) return;

  const urlFlagIdx = args.indexOf("--url");
  const urlsFlagIdx = args.indexOf("--urls");

  if (urlFlagIdx !== -1 && args[urlFlagIdx + 1]) {
    const ok = await submitWithRetry(key, [args[urlFlagIdx + 1]], dryRun);
    process.exit(ok ? 0 : 1);
  }

  if (urlsFlagIdx !== -1 && args[urlsFlagIdx + 1]) {
    const list = args[urlsFlagIdx + 1]
      .split(",")
      .map((s: string) => s.trim())
      .filter(Boolean);
    const ok = await submitWithRetry(key, list, dryRun);
    process.exit(ok ? 0 : 1);
  }

  const allFiles = collectIndexableFiles();
  const prev = loadState();
  const targets = submitAll
    ? allFiles
    : allFiles.filter((f) => prev[f.rel] !== f.hash);

  const urls = targets.map((f) => `${BASE_URL}/${f.rel}`);
  const ok = await submitWithRetry(key, urls, dryRun);
  if (ok && !dryRun) {
    saveState(allFiles);
    console.log(`[IndexNow] Updated local state file: ${path.basename(STATE_FILE)}`);
  }
  process.exit(ok ? 0 : 1);
}

main();
