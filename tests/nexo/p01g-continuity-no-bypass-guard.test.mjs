import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL, fileURLToPath as urlToPath } from "node:url";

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

// Small lexical scanner for the module-loader forms this guard supports.
// Comments and whitespace are discarded as trivia; string token values are
// decoded according to JavaScript string-literal escape rules before resolve.
function canStartRegex(tokens) {
  const previous = tokens[tokens.length - 1];
  if (!previous) return true;

  if (previous.type === "id") {
    const prior = tokens[tokens.length - 2];
    const priorPrior = tokens[tokens.length - 3];
    const isProperty = prior?.value === "." ||
      (prior?.value === "?" && priorPrior?.value === ".");
    if (isProperty) return false;
    return new Set([
      "return", "throw", "case", "delete", "void", "typeof",
      "instanceof", "in", "of", "yield", "await", "else", "do", "default"
    ]).has(previous.value);
  }

  if (previous.type !== "punct") return false;
  if (previous.value === ")") return previous.controlHeader === true;
  if (
    (previous.value === "+" && tokens[tokens.length - 2]?.value === "+") ||
    (previous.value === "-" && tokens[tokens.length - 2]?.value === "-")
  ) return false;

  return new Set([
    "(", "{", "[", ",", ";", ":", "?", "=", "!", "~",
    "+", "-", "*", "%", "&", "|", "^", "<", ">", "/"
  ]).has(previous.value);
}
function tokenize(source) {
  const tokens = [];
  let i = 0;
  let lineBreakBefore = false;
  const push = (type, value, start, end) => {
    tokens.push({ type, value, start, end, lineBreakBefore });
    lineBreakBefore = false;
  };

  // Template raw text is opaque. Each ${...} substitution is recursively
  // scanned as JavaScript, with its own lexical context and brace depth.
  // The closing interpolation brace is consumed but not emitted as code.
  function scanTemplate(inInterpolation = false) {
    const start = i++;
    let rawStart = start;
    let escaped = false;
    while (i < source.length) {
      const ch = source[i];
      if (escaped) { escaped = false; i++; continue; }
      if (ch === "\\") { escaped = true; i++; continue; }
      if (ch === "`") {
        i++;
        push("template", source.slice(rawStart, i), rawStart, i);
        return;
      }
      if (ch === "$" && source[i + 1] === "{") {
        push("template", source.slice(rawStart, i), rawStart, i);
        i += 2;
        scanCode(true);
        rawStart = i;
        continue;
      }
      i++;
    }
    if (inInterpolation) throw new Error("unterminated JavaScript template interpolation");
    throw new Error("unterminated JavaScript template literal");
  }

  function scanCode(stopAtInterpolationEnd = false) {
    const contextStart = tokens.length;
    let braceDepth = 0;
    const parenControl = [];
    const controlKeywords = new Set(["if", "while", "for", "with"]);
    while (i < source.length) {
      const c = source[i];
      if (c === " " || c === "\t" || c === "\v" || c === "\f" || c === "\r" || c === "\n") {
        if (c === "\r" || c === "\n") {
          lineBreakBefore = true;
          if (c === "\r" && source[i + 1] === "\n") i++;
        }
        i++;
        continue;
      }
      if (c === "/" && source[i + 1] === "/") {
        i += 2;
        while (i < source.length && source[i] !== "\r" && source[i] !== "\n") i++;
        lineBreakBefore = true;
        continue;
      }
      if (c === "/" && source[i + 1] === "*") {
        const end = source.indexOf("*/", i + 2);
        if (end < 0) throw new Error("unterminated block comment in product source");
        if (/[\r\n]/.test(source.slice(i + 2, end))) lineBreakBefore = true;
        i = end + 2;
        continue;
      }
      if (c === "/" && source[i + 1] !== "=" && canStartRegex(tokens.slice(contextStart))) {
        const start = i++;
        let inClass = false;
        let escaped = false;
        let closed = false;
        while (i < source.length) {
          const ch = source[i++];
          if (ch === "\r" || ch === "\n") throw new Error("line terminator in JavaScript regular expression literal");
          if (escaped) { escaped = false; continue; }
          if (ch === "\\") { escaped = true; continue; }
          if (ch === "[" && !inClass) { inClass = true; continue; }
          if (ch === "]" && inClass) { inClass = false; continue; }
          if (ch === "/" && !inClass) { closed = true; break; }
        }
        if (!closed || escaped || inClass) throw new Error("unterminated JavaScript regular expression literal");
        while (i < source.length && /[A-Za-z]/.test(source[i])) i++;
        push("regex", source.slice(start, i), start, i);
        continue;
      }
      if (c === "'" || c === '"') {
        const start = i++;
        let value = "";
        let closed = false;
        while (i < source.length) {
          const ch = source[i++];
          if (ch === c) { closed = true; break; }
          if (ch === "\r" || ch === "\n") throw new Error("unescaped line terminator in JavaScript string literal");
          if (ch !== "\\") { value += ch; continue; }
          if (i >= source.length) throw new Error("trailing escape in JavaScript string literal");
          let escaped = source[i++];
          if (escaped === "\r" || escaped === "\n") {
            if (escaped === "\r" && source[i] === "\n") i++;
            continue;
          }
          if (escaped === "x") {
            const hex = source.slice(i, i + 2);
            if (!/^[\da-fA-F]{2}$/.test(hex)) throw new Error("invalid hexadecimal escape in JavaScript string literal");
            value += String.fromCharCode(parseInt(hex, 16)); i += 2; continue;
          }
          if (escaped === "u") {
            if (source[i] === "{") {
              const end = source.indexOf("}", i + 1);
              if (end < 0) throw new Error("unterminated Unicode code-point escape");
              const hex = source.slice(i + 1, end);
              if (!/^[\da-fA-F]{1,6}$/.test(hex) || parseInt(hex, 16) > 0x10ffff) throw new Error("invalid Unicode code-point escape");
              value += String.fromCodePoint(parseInt(hex, 16)); i = end + 1;
            } else {
              const hex = source.slice(i, i + 4);
              if (!/^[\da-fA-F]{4}$/.test(hex)) throw new Error("invalid Unicode escape in JavaScript string literal");
              value += String.fromCharCode(parseInt(hex, 16)); i += 4;
            }
            continue;
          }
          const simple = { b: "\b", f: "\f", n: "\n", r: "\r", t: "\t", v: "\v", "0": "\0" };
          value += Object.prototype.hasOwnProperty.call(simple, escaped) ? simple[escaped] : escaped;
        }
        if (!closed) throw new Error("unterminated JavaScript string literal");
        push("string", value, start, i);
        continue;
      }
      if (c === "`") { scanTemplate(stopAtInterpolationEnd); continue; }
      if (c === "(") {
        const current = tokens.slice(contextStart);
        const previous = current[current.length - 1];
        const beforePrevious = current[current.length - 2];
        const beforeBeforePrevious = current[current.length - 3];
        const isProperty = beforePrevious?.value === "." ||
          (beforePrevious?.value === "?" && beforeBeforePrevious?.value === ".");
        const isControl = !isProperty && previous?.type === "id" &&
          (controlKeywords.has(previous.value) ||
            (previous.value === "await" && beforePrevious?.value === "for"));
        parenControl.push(isControl);
        push("punct", c, i, i + 1); i++; continue;
      }
      if (c === ")") {
        push("punct", c, i, i + 1);
        tokens[tokens.length - 1].controlHeader = parenControl.pop() === true;
        i++; continue;
      }
      if (c === "/") {
        const previous = tokens[tokens.length - 1];
        if (source[i + 1] !== "=" && previous?.type === "punct" && previous.value === "}") {
          throw new Error("ambiguous regular-expression or division after '}' in product source");
        }
      }
      if (c === "{") { push("punct", c, i, i + 1); i++; braceDepth++; continue; }
      if (c === "}") {
        if (stopAtInterpolationEnd && braceDepth === 0) { i++; return; }
        if (braceDepth > 0) braceDepth--;
        push("punct", c, i, i + 1); i++; continue;
      }
      if (/[A-Za-z_$]/.test(c)) {
        const start = i++;
        while (i < source.length && /[A-Za-z0-9_$]/.test(source[i])) i++;
        push("id", source.slice(start, i), start, i);
        continue;
      }
      push("punct", c, i, i + 1);
      i++;
    }
    if (stopAtInterpolationEnd) throw new Error("unterminated JavaScript template interpolation");
  }

  scanCode(false);
  return tokens;
}

// Regex literals are opaque tokens: their quotes and slashes must not
// be reinterpreted as strings, comments, or module-loader syntax.
const regexFixture = String.raw`const apostrophe = /'/g;
const escapedSlash = /\//;
const classSlashQuote = /[/'"]+/giu;
const ratio = left / right;`;
const regexFixtureTokens = tokenize(regexFixture);
assert.deepEqual(
  regexFixtureTokens.filter(token => token.type === "regex").map(token => token.value),
  ["/'/g", String.raw`/\//`, `/[/'"]+/giu`],
  "regex literals must preserve apostrophes, escaped slashes, character classes, and flags"
);
assert.equal(
  regexFixtureTokens.some(token => token.type === "punct" && token.value === "/"),
  true,
  "ordinary arithmetic division must remain a punctuator"
);
assert.deepEqual(specifiers(regexFixture), [],
  "regex literal contents must not create module specifiers");
assert.equal(hasComputedLoader(regexFixture), false,
  "regex literal contents must not create computed-loader detections");
function isPropertyToken(tokens, index) {
  return tokens[index - 1]?.value === "." ||
    (tokens[index - 1]?.value === "?" && tokens[index - 2]?.value === ".");
}

function isExactRootRequire(tokens, index) {
  if (tokens[index]?.value !== "require" || !isPropertyToken(tokens,index)) return false;
  // Exact root: module.require(...)
  if (index >= 2 && tokens[index - 1]?.value === "." &&
      tokens[index - 2]?.value === "module" &&
      !isPropertyToken(tokens,index - 2)) return true;
  // Exact root: process.mainModule.require(...)
  if (index >= 4 && tokens[index - 1]?.value === "." &&
      tokens[index - 2]?.value === "mainModule" &&
      tokens[index - 3]?.value === "." &&
      tokens[index - 4]?.value === "process" &&
      !isPropertyToken(tokens,index - 4)) return true;
  return false;
}

function isRootLoaderIdentifier(tokens, index) {
  return !isPropertyToken(tokens,index) || isExactRootRequire(tokens,index);
}

function specifiers(source) {
  const tokens = tokenize(source);
  const out = new Set();
  const addStaticFrom = start => {
    for (let j = start; j < tokens.length; j++) {
      const t = tokens[j];
      if (t.value === ";") break;
      if (j > start && t.type === "id" && (t.value === "import" || t.value === "export") && t.lineBreakBefore) break;
      if (t.type === "id" && t.value === "from" && tokens[j + 1]?.type === "string") {
        out.add(tokens[j + 1].value);
        return;
      }
    }
  };
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type !== "id") continue;
    if (t.value === "import") {
      if (isPropertyToken(tokens,i)) continue;
      const next = tokens[i + 1];
      if (next?.value === ".") continue; // import.meta
      if (next?.value === "(") {
        if (tokens[i + 2]?.type === "string" && tokens[i + 3]?.value === ")") out.add(tokens[i + 2].value);
      } else if (next?.type === "string") {
        out.add(next.value);
      } else {
        addStaticFrom(i + 1);
      }
    } else if (t.value === "export") {
      addStaticFrom(i + 1);
    } else if (t.value === "require" && isRootLoaderIdentifier(tokens,i) &&
      tokens[i + 1]?.value === "(") {
      if (tokens[i + 2]?.type === "string" && tokens[i + 3]?.value === ")") out.add(tokens[i + 2].value);
    }
  }
  return [...out];
}

function hasComputedLoader(source) {
  const tokens = tokenize(source);
  const isProperty = index => isPropertyToken(tokens,index);
  const isLiteralCall = index =>
    tokens[index + 1]?.value === "(" &&
    tokens[index + 2]?.type === "string" &&
    tokens[index + 3]?.value === ")";

  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t.type !== "id") continue;

    // A loader factory, dynamic-code evaluator, or Function constructor is
    // outside the statically enumerable module graph. Reject even a reference
    // that could be aliased and invoked later.
    if (t.value === "createRequire" || t.value === "eval" || t.value === "Function") {
      if (!isProperty(i) || tokens[i - 2]?.value === "globalThis") return true;
    }

    if (t.value === "import") {
      if (isProperty(i)) continue;
      if (tokens[i + 1]?.value === "(" && !isLiteralCall(i)) return true;
      continue;
    }

    if (t.value === "require") {
      // Only the bare loader and complete, exact-root loader chains are
      // sensitive. Ordinary receiver methods (obj.require) are not loaders.
      if (!isRootLoaderIdentifier(tokens,i)) continue;
      if (tokens[i + 1]?.value === "(") {
        if (!isLiteralCall(i)) return true;
      } else {
        // A bare or exact-root loader reference can escape and be aliased.
        return true;
      }
    }

    // Root-alias protections apply only when the root identifier is bare.
    // A property named module/process/globalThis on another receiver is an
    // ordinary object member and must not be promoted to a sensitive root.
    if (t.value === "module" && !isProperty(i) && tokens[i + 1]?.value !== ".") return true;
    if (t.value === "globalThis" && !isProperty(i) && tokens[i + 1]?.value !== ".") return true;
    if (t.value === "process" && !isProperty(i) && (
      tokens[i + 1]?.value !== "." ||
      (tokens[i + 2]?.value === "mainModule" &&
        (tokens[i + 3]?.value === "[" || tokens[i + 3]?.value === "?"))
    )) return true;
  }
  return false;
}

// Contextual loader regression matrix: both graph extraction and rejection
// must agree on the complete receiver chain, not identifier spelling alone.
const contextualLoaderCases = [
  ["require('./x')", ["./x"], false],
  ["require(target)", [], true],
  ["import('./x')", ["./x"], false],
  ["import(target)", [], true],
  ["module.require('./x')", ["./x"], false],
  ["module.require(target)", [], true],
  ["process.mainModule.require('./x')", ["./x"], false],
  ["process.mainModule.require(target)", [], true],
  ["const x = require", [], true],
  ["const x = module.require", [], true],
  ["const x = process.mainModule.require", [], true],
  ["obj.require('./x')", [], false],
  ["obj.require(target)", [], false],
  ["obj.import('./x')", [], false],
  ["obj.import(target)", [], false],
  ["obj?.require('./x')", [], false],
  ["obj?.import(target)", [], false],
  ["obj?.import('./x')", [], false],
  ["const load = obj.require", [], false],
  ["const load = obj.import", [], false],
  ["const load = foo.module.require", [], false],
  ["const load = foo.process.mainModule.require", [], false],
  ["obj.process()", [], false],
  ["obj.module.foo", [], false],
  ["foo.module.require('./x')", [], false],
  ["foo.process.mainModule.require('./x')", [], false],
  ["foo.module.require(target)", [], false],
  ["foo.process.mainModule.require(target)", [], false],
  ["module['require']('./x')", [], true],
  ["module?.require('./x')", [], true],
  ["process.mainModule['require']('./x')", [], true],
  ["process?.mainModule.require('./x')", [], true],
  ["import.meta", [], false],
  ["import a from './x'", ["./x"], false],
  ["export { a } from './x'", ["./x"], false]
];
for (const [source, expectedEdges, expectedReject] of contextualLoaderCases) {
  assert.deepEqual(specifiers(source), expectedEdges, "specifier classification: " + source);
  assert.equal(hasComputedLoader(source), expectedReject, "loader rejection classification: " + source);
}

// R1-R4 — adversarial regex/division contexts must preserve loader visibility.
const regexAfterIf = "if (condition) /\\/\\//.test(value); import(\"../core/continuity-store-internal.mjs\");";
assert.deepEqual(specifiers(regexAfterIf), ["../core/continuity-store-internal.mjs"],
  "regex literal after an if header must not hide a later dynamic import");
assert.equal(hasComputedLoader(regexAfterIf), false);
const computedAfterWhile = "while (condition) /\\/\\//.test(value); import(target);";
assert.equal(hasComputedLoader(computedAfterWhile), true,
  "computed import after a regex literal following a while header must fail closed");
const interpolationRegexNewline = "const value = " + String.fromCharCode(96) + "$" +
  "{(() => { if (condition) /\\/\\//.test(value); import(\"../core/continuity-store-internal.mjs\");\n})()}" +
  String.fromCharCode(96) + ";";
assert.deepEqual(specifiers(interpolationRegexNewline), ["../core/continuity-store-internal.mjs"],
  "regex after a control header inside a multiline interpolation must preserve imports");
assert.deepEqual(specifiers("export default /\\/\\//;"), [],
  "export default regex literals must remain opaque");
assert.equal(hasComputedLoader("const ratio = call() / denominator;"), false,
  "division after a call must not be treated as a regex");
assert.equal(hasComputedLoader("const ratio = (left + right) / denominator;"), false,
  "division after grouped expressions must not be treated as a regex");
assert.equal(hasComputedLoader("if (outer) { while (inner) /x/.test(value); }"), false,
  "nested control headers must retain their own parenthesis context");
assert.equal(hasComputedLoader("const ratio = obj.return / 2;"), false,
  "keyword-like property names must not start regex literals");
assert.equal(hasComputedLoader("const ratio = obj?.return / 2;"), false,
  "optional-chain keyword properties must not start regex literals");
assert.equal(hasComputedLoader("const ratio = obj.for(value) / 2;"), false,
  "methods named like control keywords must not start regex literals");
assert.equal(hasComputedLoader("const ratio = obj?.for(value) / 2;"), false,
  "optional-chain methods named like control keywords must not start regex literals");
assert.throws(() => tokenize("const value = {} / 2;"),
  /ambiguous regular-expression or division after/,
  "slash after a closing brace must fail closed when regex-vs-division is ambiguous");

// Template interpolation is executable JavaScript; template raw text is not.
const templateImport = "const value = `" + "${import('./template-import.mjs')}" + "`;";
assert.deepEqual(specifiers(templateImport), ["./template-import.mjs"]);
assert.equal(hasComputedLoader(templateImport), false);
const templateComputedImport = "const value = `" + "${import(target)}" + "`;";
assert.equal(hasComputedLoader(templateComputedImport), true, "computed import() inside a template interpolation must fail closed");
const templateComputedRequire = "const value = `" + "${require(target)}" + "`;";
assert.equal(hasComputedLoader(templateComputedRequire), true, "computed require() inside a template interpolation must fail closed");
const nestedTemplateImport = "const value = `" + "${`nested ${import('./nested-template.mjs')}`}" + "`;";
assert.deepEqual(specifiers(nestedTemplateImport), ["./nested-template.mjs"], "nested templates must expose executable nested substitutions");
const templateLiteralText = "const value = `import('./text-only.mjs')`;";
assert.deepEqual(specifiers(templateLiteralText), [], "loader-like text in template raw text must remain opaque");
assert.equal(hasComputedLoader(templateLiteralText), false);
const interpolationObjectBrace = "const value = `" + "${({ close: '}', load: import('./object-brace.mjs') })}" + "`;";
assert.deepEqual(specifiers(interpolationObjectBrace), ["./object-brace.mjs"], "object braces and brace characters in strings must not terminate interpolation scanning");
const interpolationCommentBrace = "const value = `" + "${/* } */ import('./comment-brace.mjs')}" + "`;";
assert.deepEqual(specifiers(interpolationCommentBrace), ["./comment-brace.mjs"], "braces in comments must not terminate interpolation scanning");
const interpolationRegexBrace = "const value = `" + "${/}/.test(input) ? import('./regex-brace.mjs') : null}" + "`;";
assert.deepEqual(specifiers(interpolationRegexBrace), ["./regex-brace.mjs"], "braces in regex literals must not terminate interpolation scanning");

// Malformed template and interpolation fixtures must fail closed.
const bt = String.fromCharCode(96);
const interp = "$" + "{";
const malformedTemplateFixtures = [
  ["E1", "const value = " + bt + "unterminated"],
  ["E2", "const value = " + bt + interp + "import('./u.mjs')" + bt],
  ["E3", "const value = " + bt + interp + "'unterminated}"],
  ["E4", "const value = " + bt + interp + "/* unterminated"],
  ["E5", "const value = " + bt + interp + "/unterminated"],
  ["E6", "const value = " + bt + interp + bt + "nested"],
  ["E7", "const value = " + bt + "trailing" + String.fromCharCode(92)],
  ["E8", "const value = " + bt + interp + bt + "nested " + interp + "import('./nested.mjs')}"]
];
const malformedTemplateExpectedErrors = [
  /unterminated JavaScript template literal/,        // E1
  /unterminated JavaScript template interpolation/, // E2
  /unterminated JavaScript string literal/,         // E3
  /unterminated block comment in product source/,   // E4
  /unterminated JavaScript regular expression literal/, // E5
  /unterminated JavaScript template interpolation/, // E6
  /unterminated JavaScript template literal/,       // E7
  /unterminated JavaScript template interpolation/  // E8
];
for (const [[name, source], expectedError] of malformedTemplateFixtures.map(
  (fixture, index) => [fixture, malformedTemplateExpectedErrors[index]]
)) {
  assert.throws(
    () => tokenize(source),
    expectedError,
    name + " malformed input must fail with its expected lexical error"
  );
}

// Escape parity fixtures R-U from the independent review.
const escapedRawInterpolation = "const value = " + bt + String.fromCharCode(92) + interp + "import('./escaped-raw.mjs')}" + bt + ";";
assert.deepEqual(specifiers(escapedRawInterpolation), [], "R: escaped ${ must remain raw template text");
const escapedBacktickThenInterpolation = "const value = " + bt + "escaped " + String.fromCharCode(92) + bt + " text " + interp + "import('./after-escaped-backtick.mjs')}" + bt + ";";
assert.deepEqual(specifiers(escapedBacktickThenInterpolation), ["./after-escaped-backtick.mjs"], "S: a later interpolation remains visible after an escaped backtick");
const evenBackslashesThenInterpolation = "const value = " + bt + String.fromCharCode(92, 92) + interp + "import('./even-backslashes-active.mjs')}" + bt + ";";
assert.deepEqual(specifiers(evenBackslashesThenInterpolation), ["./even-backslashes-active.mjs"], "T: even backslash parity leaves interpolation active");
const escapedBackslashThenClosedTemplate = "const value = " + bt + "escaped " + String.fromCharCode(92, 92) + bt + "; import('./after-template-close.mjs');";
assert.deepEqual(specifiers(escapedBackslashThenClosedTemplate), ["./after-template-close.mjs"], "U: escaped backslash preserves the closing backtick and later import");

async function resolve(from, spec) {
  if (spec.startsWith("node:")) return null;
  let moduleUrl;
  if (spec.startsWith("file:")) moduleUrl = new URL(spec);
  else if (spec.startsWith(".") || path.isAbsolute(spec)) {
    moduleUrl = path.isAbsolute(spec) ? pathToFileURL(spec) : new URL(spec, pathToFileURL(from));
  } else {
    throw new Error("unsupported non-relative module specifier in product roots: " + spec + " from " + path.relative(root, from));
  }
  moduleUrl.search = "";
  moduleUrl.hash = "";
  const base = urlToPath(moduleUrl);
  for (const candidate of [base, base + ".mjs", base + ".js", path.join(base, "index.mjs")]) {
    try {
      if ((await fs.stat(candidate)).isFile()) return await fs.realpath(candidate);
    } catch {}
  }
  return null;
}

async function resolveRequired(from, spec) {
  const target = await resolve(from, spec);
  if (target) return target;
  if (spec.startsWith(".") || path.isAbsolute(spec) || spec.startsWith("file:")) {
    throw new Error("unresolved relative product import must fail closed: " + spec + " from " + path.relative(root, from));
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
    const target = await resolveRequired(file,spec);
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
assert.equal(hasComputedLoader('module["require"]("./private.mjs")'), true,
  "computed module.require access must fail closed even with a literal argument");
assert.equal(hasComputedLoader('module["req" + "uire"]("./private.mjs")'), true,
  "concatenated computed module loader keys must fail closed");
assert.equal(hasComputedLoader('const loader = require; loader("./private.mjs")'), true,
  "a bare require reference that can be aliased must fail closed");
assert.equal(hasComputedLoader('const loader = module.require; loader("./private.mjs")'), true,
  "a module.require reference that can be aliased must fail closed");
assert.equal(hasComputedLoader('eval("import(\'./private.mjs\')")'), true,
  "eval-based module loading must fail closed");
assert.equal(hasComputedLoader('new Function("return import(\'./private.mjs\')")()'), true,
  "Function-constructor module loading must fail closed");
assert.equal(hasComputedLoader('globalThis["req" + "uire"]("./private.mjs")'), true,
  "computed globalThis loader access must fail closed");
assert.equal(hasComputedLoader('process.mainModule["require"]("./private.mjs")'), true,
  "computed process.mainModule loader access must fail closed");
assert.equal(hasComputedLoader('module?.["require"]("./private.mjs")'), true,
  "optional-chain computed module loader access must fail closed");
assert.equal(hasComputedLoader('const mod = module; mod.require("./private.mjs")'), true,
  "a module object alias must fail closed");
assert.equal(hasComputedLoader('globalThis?.["req" + "uire"]("./private.mjs")'), true,
  "optional-chain computed globalThis loader access must fail closed");
assert.equal(hasComputedLoader('const root = globalThis; root.require("./private.mjs")'), true,
  "a globalThis alias must fail closed");
assert.equal(hasComputedLoader('process["mainModule"]["require"]("./private.mjs")'), true,
  "computed process.mainModule access must fail closed");
assert.equal(hasComputedLoader('const proc = process; proc.mainModule.require("./private.mjs")'), true,
  "a process object alias must fail closed because it can expose mainModule loaders");
assert.equal(hasComputedLoader('object.eval("not a global evaluator")'), false,
  "ordinary object methods named eval must not be treated as global eval");
assert.equal(hasComputedLoader('module.require("./literal-private.mjs")'), false,
  "literal module.require calls remain statically enumerable");
assert.deepEqual(specifiers('module.require("./literal-private.mjs")'), ["./literal-private.mjs"],
  "literal module.require calls must remain represented in the import graph");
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
const guardFixture = path.join(root, "tests/nexo/guard-resolver-fixture.mjs");
const absoluteStore = path.join(root, internalStore);

// F1 — a quoted prefix does not make a concatenated loader literal.
assert.equal(hasComputedLoader('import("./x.mjs" + "")'), true,
  "quote-prefixed concatenated dynamic imports must fail closed");
assert.equal(hasComputedLoader('require("./x.cjs" + suffix)'), true,
  "quote-prefixed concatenated CommonJS loaders must fail closed");
assert.deepEqual(specifiers('import("./x.mjs" + "")'), [],
  "a computed loader expression must not be mistaken for a literal graph edge");

// F2 — decode JavaScript escapes before resolving a module path, and never
// silently discard an unresolved relative edge from the declared product graph.
const escapedExistingSpecifier = specifiers('import("../../src/nexo/core/continuity-store-internal\\u002emjs")')[0];
assert.equal(escapedExistingSpecifier, "../../src/nexo/core/continuity-store-internal.mjs");
assert.equal(await resolveRequired(guardFixture, escapedExistingSpecifier), await fs.realpath(absoluteStore),
  "escaped JavaScript module specifiers must resolve using their decoded runtime value");
const escapedMissingSpecifier = specifiers('import("./missing\\u002emjs")')[0];
await assert.rejects(
  resolveRequired(guardFixture, escapedMissingSpecifier),
  /unresolved relative product import must fail closed/,
  "an unresolved escaped relative import must not silently disappear from the graph"
);

// F3 — static import/export declarations are tokenized across comments and
// same-line statement boundaries.
assert.deepEqual(specifiers('import /*c*/ "./a.mjs";'), ["./a.mjs"]);
assert.deepEqual(specifiers('import a from /*c*/ "./b.mjs";'), ["./b.mjs"]);
assert.deepEqual(specifiers('export { a } from /*c*/ "./c.mjs";'), ["./c.mjs"]);
assert.deepEqual(specifiers('; import "./same-line.mjs";'), ["./same-line.mjs"]);
assert.deepEqual(specifiers('; export * from "./same-line-export.mjs";'), ["./same-line-export.mjs"]);
const sorted = s => [...s].sort();
assert.deepEqual(sorted(imports.get(internalStore)??[]),["src/nexo/core/continuity-bootstrap-internal.mjs","src/nexo/core/continuity-store.mjs"],
  "private store implementation may be imported only by the bootstrap primitive and the restricted production facade");
assert.deepEqual(sorted(imports.get(internalBootstrap)??[]),["scripts/nexo-continuity-bootstrap.mjs"],
  "private bootstrap primitive may be imported only by the foreground CLI from product roots");

// Resolver self-checks: alternate literal forms must canonicalize to the same
// importer edge, not disappear from the graph.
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
