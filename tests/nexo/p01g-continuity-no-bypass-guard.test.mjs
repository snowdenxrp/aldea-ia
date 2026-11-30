import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const internalStore = "src/nexo/core/continuity-store-internal.mjs";
const internalBootstrap = "src/nexo/core/continuity-bootstrap-internal.mjs";
async function walk(dir) {
  const out = [];
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name);
    if (item.isDirectory()) out.push(...await walk(full));
    else if (item.isFile() && /\.(mjs|js|cjs)$/.test(item.name)) out.push(full);
  }
  return out;
}
const trivia = String.raw\`(?:\s+|\/\*[\s\S]*?\*\/|\/\/[^\r\n]*(?:\r?\n|$))*\`;
const literal = String.raw\`["']([^"']+)["']\`;
function specifiers(source) {
  const out = new Set();
  for (const re of [
    /(?:^|\n)\s*(?:import|export)\s+(?:[\s\S]*?\s+from\s*)?["']([^"']+)["']/g,
    new RegExp(String.raw\`\bimport\${trivia}\(\${trivia}\${literal}\${trivia}\)\`, "g"),
    new RegExp(String.raw\`\brequire\${trivia}\(\${trivia}\${literal}\${trivia}\)\`, "g"),
    new RegExp(String.raw\`\bmodule\${trivia}\.\${trivia}require\${trivia}\(\${trivia}\${literal}\${trivia}\)\`, "g"),
    new RegExp(String.raw\`\bprocess\${trivia}\.\${trivia}mainModule\${trivia}\.\${trivia}require\${trivia}\(\${trivia}\${literal}\${trivia}\)\`, "g")
  ]) { let m; while ((m = re.exec(source))) out.add(m[1]); }
  return [...out];
}
function hasComputedLoader(source) {
  return new RegExp(String.raw\`\bimport\${trivia}\(\${trivia}(?!["'])\`).test(source)
    || new RegExp(String.raw\`\brequire\${trivia}\(\${trivia}(?!["'])\`).test(source)
    || new RegExp(String.raw\`\bmodule\${trivia}\.\${trivia}require\${trivia}\(\${trivia}(?!["'])\`).test(source)
    || new RegExp(String.raw\`\bprocess\${trivia}\.\${trivia}mainModule\${trivia}\.\${trivia}require\${trivia}\(\${trivia}(?!["'])\`).test(source)
    || new RegExp(String.raw\`\bcreateRequire\${trivia}\(\`).test(source);
}
async function resolve(from, spec) {
  if (spec.startsWith("node:")) return null;
  let moduleUrl;
  if (spec.startsWith("file:")) moduleUrl = new URL(spec);
  else if (spec.startsWith(".") || path.isAbsolute(spec)) moduleUrl = new URL(spec, pathToFileURL(from));
  else throw new Error("unsupported non-relative module specifier in product roots: " + spec + " from " + path.relative(root, from));
  // Query/fragment identify an ESM module URL, not a different filesystem entry.
  moduleUrl.search = "";
  moduleUrl.hash = "";
  const base = fileURLToPath(moduleUrl);
  for (const candidate of [base, base+".mjs", base+".js", path.join(base,"index.mjs")]) {
    try {
      if ((await fs.stat(candidate)).isFile()) return await fs.realpath(candidate);
    } catch {}
  }
  return null;
}
const packageConfig = JSON.parse(await fs.readFile(path.join(root,"package.json"),"utf8"));
const packageEntryFiles = Object.entries(packageConfig.scripts)
  .filter(([name]) => name !== "test")
  .flatMap(([,command]) => [...command.matchAll(/node\s+(scripts\/[A-Za-z0-9_./-]+\.mjs)/g)].map(match => path.join(root,match[1])));
const productFiles = new Set([
  ...await walk(path.join(root,"src/nexo")),
  ...(await fs.readdir(path.join(root,"scripts"))).filter(n=>n.startsWith("nexo")&&n.endsWith(".mjs")).map(n=>path.join(root,"scripts",n)),
  ...packageEntryFiles
]);
const imports = new Map(), computed = [];
// Expand the declared entry roots through every statically resolved local
// dependency. A helper outside src/nexo is still part of the product import
// graph when a Nexo entrypoint can reach it.
for (const file of productFiles) {
  const source = await fs.readFile(file,"utf8");
  const rel = path.relative(root,file).split(path.sep).join("/");
  if (hasComputedLoader(source)) computed.push(rel);
  for (const spec of specifiers(source)) {
    const target = await resolve(file,spec);
    if (!target) continue;
    const relativeTarget = path.relative(root,target);
    if (relativeTarget === ".." || relativeTarget.startsWith(".."+path.sep) || path.isAbsolute(relativeTarget)) {
      throw new Error("product import resolves outside the repository boundary: " + spec + " from " + rel);
    }
    productFiles.add(target);
    const key = relativeTarget.split(path.sep).join("/");
    if (!imports.has(key)) imports.set(key,new Set());
    imports.get(key).add(rel);
  }
}
assert.deepEqual(specifiers('module.require("./private.mjs"); process.mainModule.require("./other.mjs");'),
  ["./private.mjs", "./other.mjs"],
  "literal module.require and process.mainModule.require edges must be included");
assert.equal(hasComputedLoader('module.require(target)'), true,
  "computed module.require calls must fail closed");
assert.equal(hasComputedLoader('process.mainModule.require(target)'), true,
  "computed process.mainModule.require calls must fail closed");
const commentedLiteralLoaders = [
  'import /* gap */ ("./a.mjs")',
  'import // gap\n ("./b.mjs")',
  'require /* gap */ ("./c.cjs")',
  'module.require /* gap */ ("./d.cjs")',
  'process.mainModule.require /* gap */ ("./e.cjs")'
];
for (const source of commentedLiteralLoaders) {
  assert.equal(specifiers(source).length, 1,
    "literal module loaders separated by comments must remain visible to the import graph");
  assert.equal(hasComputedLoader(source), false,
    "comment-separated literal module loaders must not be misclassified as computed");
}
assert.equal(hasComputedLoader('import /* gap */ (target)'), true,
  "comment-separated computed import must fail closed");
assert.equal(hasComputedLoader('require // gap\n (target)'), true,
  "line-comment-separated computed require must fail closed");
const sorted = s => [...s].sort();
assert.deepEqual(sorted(imports.get(internalStore)??[]),["src/nexo/core/continuity-bootstrap-internal.mjs","src/nexo/core/continuity-store.mjs"],
  "private store implementation may be imported only by the bootstrap primitive and the restricted production facade");
assert.deepEqual(sorted(imports.get(internalBootstrap)??[]),["scripts/nexo-continuity-bootstrap.mjs"],
  "private bootstrap primitive may be imported only by the foreground CLI from product roots");

// Resolver self-checks: alternate literal forms must canonicalize to the same
// importer edge, not disappear from the graph.
const guardFixture = path.join(root, "tests/nexo/guard-resolver-fixture.mjs");
const absoluteStore = path.join(root, internalStore);
assert.equal(await resolve(guardFixture, absoluteStore), await fs.realpath(absoluteStore));
assert.equal(await resolve(guardFixture, pathToFileURL(absoluteStore).href), await fs.realpath(absoluteStore));
assert.equal(await resolve(guardFixture, "../../src/nexo/core/continuity-store-internal.mjs"),
  await fs.realpath(absoluteStore));
assert.equal(await resolve(guardFixture, "../../src/nexo/core/continuity-store-internal.mjs?variant=1"),
  await fs.realpath(absoluteStore), "ESM query strings must not hide the underlying filesystem import edge");
assert.equal(await resolve(guardFixture, "../../src/nexo/core/continuity-store-internal.mjs#fragment"),
  await fs.realpath(absoluteStore), "ESM fragments must not hide the underlying filesystem import edge");
assert.equal(await resolve(guardFixture, "../../src/nexo/core/continuity-store-internal%2Emjs"),
  await fs.realpath(absoluteStore), "URL-encoded path segments must canonicalize before graph lookup");
await assert.rejects(
  resolve(guardFixture, "#nexo/continuity-store-internal"),
  /unsupported non-relative module specifier/,
  "package-import aliases must fail closed unless explicitly resolved and accounted for"
);

const testRoots = await walk(path.join(root,"tests/nexo"));
const testImporters = new Map();
for (const file of testRoots) {
  const rel = path.relative(root,file).split(path.sep).join("/");
  const source = await fs.readFile(file,"utf8");
  for (const spec of specifiers(source)) {
    const target = await resolve(file,spec);
    if (!target) continue;
    const key = path.relative(root,target).split(path.sep).join("/");
    if (!testImporters.has(key)) testImporters.set(key,new Set());
    testImporters.get(key).add(rel);
  }
}
assert.deepEqual(sorted(testImporters.get(internalStore)??[]),["tests/nexo/support/continuity-test-support.mjs"]);
assert.deepEqual(sorted(testImporters.get(internalBootstrap)??[]),["tests/nexo/support/continuity-test-support.mjs"]);

const publicStore=await fs.readFile(path.join(root,"src/nexo/core/continuity-store.mjs"),"utf8");
assert.match(publicStore,/loadCurrent:\s*store\.loadCurrent/);
assert.match(publicStore,/commitIfCurrent:\s*store\.commitIfCurrent/);
assert.doesNotMatch(publicStore,/initializeExclusive|\binitialize\s*:/);
const service=await fs.readFile(path.join(root,"src/nexo/core/continuity-service.mjs"),"utf8");
assert.doesNotMatch(service,/legacyMemory|allowEmptyInitialization|bootstrapNexoContinuityStore/);
assert.match(service,/NEXO_CONTINUITY_INITIAL_STATE_UNKNOWN/);
const compat=await fs.readFile(path.join(root,"scripts/nexo-continuity.mjs"),"utf8");
assert.doesNotMatch(compat,/bootstrapNexoContinuityStore|initializeExclusive/);
const cli=await fs.readFile(path.join(root,"scripts/nexo-continuity-bootstrap.mjs"),"utf8");
assert.match(cli,/bootstrapNexoContinuityStoreInternal/);
assert.doesNotMatch(cli,/export\s+(?:async\s+)?function\s+runNexoContinuityBootstrapCli/);
const supportPath=path.join(root,"tests/nexo/support/continuity-test-support.mjs");
assert.ok((await fs.stat(supportPath)).isFile());
for (const file of productFiles) {
  const source=await fs.readFile(file,"utf8");
  assert.equal(source.includes("tests/nexo/support/continuity-test-support"),false,
    path.relative(root,file)+" must not import test-only fixture support");
}
const pkg=packageConfig;
assert.equal(pkg.scripts["nexo:continuity:bootstrap"],"node scripts/nexo-continuity-bootstrap.mjs");
assert.equal(Object.values(pkg.scripts).some(v=>/continuity-(?:store|bootstrap)-internal/.test(v)),false);

for (const workflow of [
  ".github/workflows/nexo-m0-acceptance.yml",
  ".github/workflows/nexo-m0-chronicle.yml",
  ".github/workflows/nexo-m0-mission-status.yml",
  ".github/workflows/nexo-m0-repair-crash-cuts.yml",
  ".github/workflows/nexo-m0-settlement-replay.yml",
  ".github/workflows/nexo-mission-admission-continuity.yml"
]) {
  const source = await fs.readFile(path.join(root,workflow),"utf8");
  for (const requiredPath of ["src/nexo/core/**","src/nexo/application/**","scripts/nexo-continuity*.mjs","tests/nexo/**"]) {
    assert.equal(source.includes(requiredPath),true,workflow+" must trigger for P01-G boundary changes: "+requiredPath);
  }
}
for (const requiredTest of [
  "tests/nexo/p01g-continuity-no-bypass-guard.test.mjs",
  "tests/nexo/continuity-store.test.mjs",
  "tests/nexo/continuity-migration.test.mjs",
  "tests/nexo/continuity-bootstrap-launcher.test.mjs",
  "tests/nexo/continuity-contract.test.mjs",
  "tests/nexo/continuity-service-options-input-guard.test.mjs"
]) assert.equal(pkg.scripts.test.includes(requiredTest),true,"npm test must include "+requiredTest);


const deterministicWorkflow = await fs.readFile(path.join(root,".github/workflows/nexo-deterministic-tests.yml"),"utf8");
assert.equal(deterministicWorkflow.includes("ncs-m0-p01g-no-bypass-implementation-2026-11-28"),true,
  "the exact implementation branch must run the full npm test suite in CI");
for (const workflow of [
  ".github/workflows/nexo-m0-acceptance.yml",
  ".github/workflows/nexo-m0-chronicle.yml",
  ".github/workflows/nexo-m0-mission-status.yml",
  ".github/workflows/nexo-m0-repair-crash-cuts.yml",
  ".github/workflows/nexo-m0-settlement-replay.yml"
]) {
  const source = await fs.readFile(path.join(root,workflow),"utf8");
  assert.equal(source.includes("ncs-m0-p01g-no-bypass-implementation-2026-11-28"),true,
    workflow+" must run on the isolated P01-G implementation branch");
}

assert.deepEqual(computed,[],
  "computed import() and require() specifiers anywhere in the declared product roots are unsupported and must fail closed");
console.log("P01-G no-bypass architecture guard passed for canonicalized static, literal-dynamic, and literal CommonJS imports across all declared product roots.");
