import assert from "node:assert/strict";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = (name) => readFileSync(join(root, name), "utf8");
const html = read("index.html");
const sw = read("sw.js");
const manifest = JSON.parse(read("manifest.webmanifest"));

assert.match(html, /<meta charset=["']utf-8["']/i, "HTML charset must be declared");
assert.match(html, /<meta name=["']viewport["']/i, "responsive viewport must be present");

const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(scripts.length, 1, "expected exactly one inline application script");

const temp = mkdtempSync(join(tmpdir(), "workspace-check-"));
try {
  const sourcePath = join(temp, "app.js");
  writeFileSync(sourcePath, scripts[0][1], "utf8");
  const result = spawnSync(process.execPath, ["--check", sourcePath], { encoding: "utf8" });
  assert.equal(result.status, 0, `inline JavaScript syntax check failed:\\n${result.stderr || result.stdout}`);
} finally {
  rmSync(temp, { recursive: true, force: true });
}

assert.match(html, /https:\\/\\/ai-gateway\\.kilo\\.ai\\/api\\/v1\\/chat\\/completions/, "Kilo Gateway endpoint must be configured");
assert.match(html, /kilo-auto\\/free/, "Kilo Auto Free route must be configured");
assert.match(html, /baidu\\/ernie-5\\.5-flash-preview:free/, "free ERNIE route must be configured");
assert.match(html, /referrerPolicy:["']no-referrer["']/, "cloud requests should suppress the referrer");
assert.match(html, /Do not send passwords, personal records/, "cloud privacy warning must be visible");

assert.ok(manifest.name && manifest.start_url && Array.isArray(manifest.icons), "web app manifest must have required fields");
for (const icon of manifest.icons) {
  assert.ok(icon.src && existsSync(join(root, icon.src.replace(/^\\.\\//, ""))), `manifest icon is missing: ${icon.src}`);
}
assert.match(sw, /const CACHE = ["']pritidipa-das-shell-v13["']/, "service worker cache version must be bumped");
const assetMatch = sw.match(/const ASSETS = \\[([^\\]]+)\\]/);
assert.ok(assetMatch, "service worker asset list must exist");
for (const item of assetMatch[1].matchAll(/["']([^"']+)["']/g)) {
  const asset = item[1].replace(/^\\.\\//, "");
  assert.ok(existsSync(join(root, asset)), `service worker asset is missing: ${asset}`);
}

console.log("Workspace validation passed: HTML shell, inline JavaScript syntax, manifest, service-worker assets, and Kilo routes.");
