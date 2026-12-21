const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");

function loadData() {
  const code = fs.readFileSync(path.join(root, "data/integration-data.js"), "utf8");
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(code, context);
  return context.window.ID_DATA;
}

test("required project files exist", () => {
  const required = [
    "index.html",
    "styles.css",
    "data/integration-data.js",
    "js/integration-app.js",
    "readme.md",
    "license.md",
    ".gitignore",
    "assets/header.jpg",
    "assets/app-icon.png",
    "README/features.md",
    "README/usage.md",
    "README/architecture.md",
    "README/privacy.md"
  ];
  for (const rel of required) {
    assert.ok(fs.existsSync(path.join(root, rel)), `Missing file: ${rel}`);
  }
});

test("integration-data.js loads with valid collections", () => {
  const data = loadData();
  assert.ok(data && typeof data === "object");
  assert.ok(Array.isArray(data.references) && data.references.length >= 10);
  assert.ok(Array.isArray(data.recipes) && data.recipes.length >= 15);
  assert.ok(Array.isArray(data.troubleshooting) && data.troubleshooting.length >= 7);
  assert.ok(Array.isArray(data.defaultChecklist) && data.defaultChecklist.length >= 6);
});

test("all reference, recipe, and troubleshooting IDs are unique", () => {
  const data = loadData();
  const seen = new Set();
  for (const item of [...data.references, ...data.recipes, ...data.troubleshooting, ...data.defaultChecklist]) {
    assert.ok(item.id, "Every item must have an id");
    assert.ok(!seen.has(item.id), `Duplicate id: ${item.id}`);
    seen.add(item.id);
  }
});

test("references have required source trust metadata", () => {
  const data = loadData();
  const validTrust = new Set(["official", "standards", "verified", "community", "note", "ai_draft"]);
  for (const ref of data.references) {
    assert.ok(ref.title, `Reference ${ref.id} missing title`);
    assert.ok(ref.category, `Reference ${ref.id} missing category`);
    assert.ok(validTrust.has(ref.source_type), `Invalid source_type on ${ref.id}: ${ref.source_type}`);
    assert.ok(Array.isArray(ref.sections) && ref.sections.length > 0, `Reference ${ref.id} has no sections`);
  }
});

test("recipes include code, language, runtime, and warning", () => {
  const data = loadData();
  for (const rec of data.recipes) {
    assert.ok(rec.title, `Recipe ${rec.id} missing title`);
    assert.ok(rec.language, `Recipe ${rec.id} missing language`);
    assert.ok(rec.runtime, `Recipe ${rec.id} missing runtime`);
    assert.ok(rec.code && rec.code.trim().length > 0, `Recipe ${rec.id} has empty code`);
    assert.ok(rec.warning, `Recipe ${rec.id} missing compatibility warning`);
  }
});

test("index.html includes core tabs and tools", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  for (const marker of [
    'data-tab="home"',
    'data-tab="reference"',
    'data-tab="cookbook"',
    'data-tab="api"',
    'data-tab="payload"',
    'data-tab="troubleshoot"',
    'data-tab="notes"',
    'data-tab="help"',
    'data-tab="settings"',
    'id="search-modal"',
    'id="xpath-input"',
    'id="openapi-file"'
  ]) {
    assert.ok(html.includes(marker), `index.html missing marker: ${marker}`);
  }
});
