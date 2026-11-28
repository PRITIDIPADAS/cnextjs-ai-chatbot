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

assert.ok(html.includes("<meta charset="), "HTML charset must be declared");
assert.ok(html.includes('name="viewport"'), "responsive viewport must be present");
assert.equal(html.split("<script>").length - 1, 1, "expected one inline application script");
assert.equal(html.split("</script>").length - 1, 1, "expected one closing application script tag");
const scriptStart = html.indexOf("<script>") + "<script>".length;
const scriptEnd = html.lastIndexOf("</script>");
assert.ok(scriptEnd > scriptStart, "inline application script must not be empty");
const inlineScript = html.slice(scriptStart, scriptEnd);

const temp = mkdtempSync(join(tmpdir(), "workspace-check-"));
try {
  const sourcePath = join(temp, "app.js");
  writeFileSync(sourcePath, inlineScript, "utf8");
  const result = spawnSync(process.execPath, ["--check", sourcePath], { encoding: "utf8" });
  assert.equal(result.status, 0, "inline JavaScript syntax check failed: " + (result.stderr || result.stdout));
} finally {
  rmSync(temp, { recursive: true, force: true });
}

assert.ok(html.includes("https://ai-gateway.kilo.ai/api/v1/chat/completions"), "Kilo Gateway endpoint must be configured");
assert.ok(html.includes("kilo-auto/free"), "Kilo Auto Free route must be configured");
assert.ok(html.includes("baidu/ernie-5.5-flash-preview:free"), "free ERNIE route must be configured");
assert.ok(html.includes('referrerPolicy:"no-referrer"'), "cloud requests should suppress the referrer");
assert.ok(html.includes("Do not send passwords, personal records"), "cloud privacy warning must be visible");

assert.ok(manifest.name && manifest.start_url && Array.isArray(manifest.icons), "web app manifest must have required fields");
for (const icon of manifest.icons) {
  const asset = icon.src.startsWith("./") ? icon.src.slice(2) : icon.src;
  assert.ok(asset && existsSync(join(root, asset)), "manifest icon is missing: " + icon.src);
}
assert.ok(sw.includes('const CACHE = "pritidipa-das-shell-v13";'), "service worker cache version must be bumped");
for (const asset of ["index.html", "manifest.webmanifest", "icon.svg"]) {
  assert.ok(sw.includes(asset), "service worker must cache " + asset);
  assert.ok(existsSync(join(root, asset)), "service worker asset is missing: " + asset);
}

console.log("Workspace validation passed: inline JavaScript syntax, manifest, service-worker assets, privacy notice, and Kilo routes.");
