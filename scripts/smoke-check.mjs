import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const html = readFileSync("index.html", "utf8");
const manifest = JSON.parse(readFileSync("manifest.webmanifest", "utf8"));
const worker = readFileSync("sw.js", "utf8");
const readme = readFileSync("README.md", "utf8");

const scripts = [...html.matchAll(/<script\\b[^>]*>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(scripts.length, 1, "Expected exactly one application script");
new Function(scripts[0][1]);

const ids = [...html.matchAll(/\\bid=["']([^"']+)["']/g)].map((match) => match[1]);
const duplicateIds = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
assert.deepEqual(duplicateIds, [], "HTML element IDs must be unique");

const references = [...html.matchAll(/\\$\\(["']([^"']+)["']\\)/g)].map((match) => match[1]);
const missingIds = [...new Set(references.filter((id) => !ids.includes(id)))];
assert.deepEqual(missingIds, [], "Every JavaScript DOM lookup must resolve to an HTML ID");

const assignedHandlers = [...html.matchAll(/\\$\\(["']([^"']+)["']\\)\\.(?:onclick|oninput|onchange|onkeydown)\\s*=/g)].map((match) => match[1]);
const missingHandlerIds = [...new Set(assignedHandlers.filter((id) => !ids.includes(id)))];
assert.deepEqual(missingHandlerIds, [], "Every directly-bound UI handler must resolve to an HTML ID");

for (const required of [
  "async function send()",
  "async function testCloudProviders()",
  "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
  "https://api.llmfaucet.dev/v1/chat/completions",
  "Olala-v1.0-mini-7A1B",
  "SmolLM2-360M-Instruct-q4f16_1-MLC",
  "SmolLM2-360M-Instruct-q4f32_1-MLC",
  "SmolLM2-135M-Instruct-q0f32-MLC",
  "new AbortController()",
]) {
  assert.ok(html.includes(required), `Missing required application feature: ${required}`);
}

assert.ok(manifest.name, "Web app manifest must have a name");
assert.match(worker, /const CACHE = "pritidipa-das-shell-v[0-9]+";/, "Service worker cache must be versioned");
assert.match(readme, /automatic provider fallback/i, "README must describe the provider fallback");

console.log("PASS: JavaScript syntax, unique IDs, DOM references, UI handlers, model/API fallbacks, manifest and service-worker version.");
