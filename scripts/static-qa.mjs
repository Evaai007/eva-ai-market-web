import { spawnSync } from "node:child_process";
import fs from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const ignored = new Set([".git", "node_modules", ".wrangler", "test-results"]);
const failures = [];
const files = [];

async function walk(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory() && ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else files.push(full);
  }
}

await walk(root);
const jsFiles = files.filter(file => /\.(?:js|mjs|cjs)$/.test(file));
for (const file of jsFiles) {
  const source = await fs.readFile(file, "utf8");
  // Parse as an ES module so import/export syntax is checked consistently,
  // regardless of the repository's default package module mode.
  const result = spawnSync(process.execPath, ["--check", "--input-type=module"], {
    input: source,
    encoding: "utf8"
  });
  if (result.status !== 0) {
    failures.push({ file: path.relative(root, file), error: (result.stderr || result.stdout).trim() });
  }
}

const htmlFiles = files.filter(file => file.endsWith(".html"));
for (const file of htmlFiles) {
  const html = await fs.readFile(file, "utf8");
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    const attributes = match[1] || "";
    if (/\bsrc\s*=|\btype\s*=\s*["'](?:module|application\/json|application\/ld\+json)["']/i.test(attributes)) continue;
    const source = match[2].trim();
    if (!source) continue;
    try {
      new Function(source);
    } catch (error) {
      failures.push({ file: path.relative(root, file), error: "Invalid inline JavaScript: " + error.message });
    }
  }
  for (const match of html.matchAll(/<(?:script|link)\b[^>]*?(?:src|href)\s*=\s*["']([^"']+)["'][^>]*>/gi)) {
    const raw = match[1];
    if (/^(?:https?:|\/\/|data:|mailto:|#)/i.test(raw)) continue;
    const pathname = raw.split(/[?#]/, 1)[0];
    if (!pathname || pathname.startsWith("javascript:") || pathname.startsWith("/_vercel/") || pathname.startsWith("/_next/")) continue;
    const target = path.resolve(root, pathname.startsWith("/") ? "." + pathname : path.relative(root, file) + "/../" + pathname);
    try {
      await fs.access(target);
    } catch {
      failures.push({ file: path.relative(root, file), error: "Missing local asset: " + raw });
    }
  }
}

console.log(`Static QA: checked ${jsFiles.length} JavaScript files and ${htmlFiles.length} HTML files.`);
if (failures.length) {
  for (const failure of failures) console.error("FAIL", failure.file, failure.error);
  process.exitCode = 1;
} else {
  console.log("PASS: JavaScript syntax and local HTML asset references.");
}
