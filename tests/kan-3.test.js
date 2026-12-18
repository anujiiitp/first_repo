"use strict";

const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const { performance } = require("node:perf_hooks");

const workspaceRoot = path.resolve(__dirname, "..");
const scriptSource = fs.readFileSync(path.join(workspaceRoot, "script.js"), "utf8");

function loadApplication(document) {
  const context = vm.createContext({
    document,
    console,
    Number,
    BigInt,
    RangeError,
    String,
  });
  vm.runInContext(scriptSource, context);
  return context;
}

function createElement(initialValue = "") {
  return {
    value: initialValue,
    textContent: "",
    attributes: new Map(),
    listeners: new Map(),
    addEventListener(type, handler) {
      this.listeners.set(type, handler);
    },
    setAttribute(name, value) {
      this.attributes.set(name, value);
    },
    removeAttribute(name) {
      this.attributes.delete(name);
    },
    focus() {
      this.focused = true;
    },
  };
}

function createAppDom() {
  const elements = {
    "#fibonacci-form": createElement(),
    "#term-count": createElement(),
    "#clear-button": createElement(),
    "#validation-message": createElement(),
    "#series-output": createElement(),
  };
  return {
    elements,
    querySelector(selector) {
      return elements[selector] ?? null;
    },
  };
}

test("AC-001: 1 term displays 0", () => {
  const context = loadApplication(undefined);
  assert.deepEqual(Array.from(context.generateFibonacci(1)), ["0"]);
});

test("AC-002: 2 terms display 0, 1", () => {
  const context = loadApplication(undefined);
  assert.deepEqual(Array.from(context.generateFibonacci(2)), ["0", "1"]);
});

test("AC-003: 7 terms match the acceptance sequence", () => {
  const context = loadApplication(undefined);
  assert.deepEqual(
    Array.from(context.generateFibonacci(7)),
    ["0", "1", "1", "2", "3", "5", "8"],
  );
});

test("AC-004: supported range 1 through 100 generates exactly N exact terms", () => {
  const context = loadApplication(undefined);

  for (let count = 1; count <= 100; count += 1) {
    const terms = context.generateFibonacci(count);
    assert.equal(Array.from(terms).length, count);
  }

  const hundred = context.generateFibonacci(100);
  assert.equal(hundred[99], "218922995834555169026");
  assert.equal(hundred.length, 100);
});

test("AC-005 through AC-009: missing, malformed, and out-of-range values are rejected", () => {
  const context = loadApplication(undefined);
  const invalidValues = [
    ["", "Enter the number of terms."],
    ["   ", "Enter the number of terms."],
    ["0", "Enter at least 1 term."],
    ["-1", "Enter a positive whole number."],
    ["1.5", "Enter a positive whole number."],
    ["abc", "Enter a positive whole number."],
    ["12!", "Enter a positive whole number."],
    ["101", "Enter no more than 100 terms."],
  ];

  for (const [value, message] of invalidValues) {
    const result = context.validateTerms(value);
    assert.equal(result.valid, false);
    assert.equal(result.message, message);
  }

  for (const value of ["1", "2", "7", "100"]) {
    assert.equal(context.validateTerms(value).valid, true);
  }
});

test("AC-010 through AC-012: Generate replaces output and Clear resets state", () => {
  const dom = createAppDom();
  const context = loadApplication(dom);
  const input = dom.elements["#term-count"];
  const output = dom.elements["#series-output"];
  const validation = dom.elements["#validation-message"];
  const form = dom.elements["#fibonacci-form"];
  const clear = dom.elements["#clear-button"];

  input.value = "7";
  form.listeners.get("submit")({ preventDefault() {} });
  assert.equal(output.textContent, "0, 1, 1, 2, 3, 5, 8");

  input.value = "2";
  form.listeners.get("submit")({ preventDefault() {} });
  assert.equal(output.textContent, "0, 1");

  input.value = "101";
  form.listeners.get("submit")({ preventDefault() {} });
  assert.equal(output.textContent, "");
  assert.equal(validation.textContent, "Enter no more than 100 terms.");
  assert.equal(input.attributes.get("aria-invalid"), "true");

  clear.listeners.get("click")();
  assert.equal(input.value, "");
  assert.equal(input.attributes.has("aria-invalid"), false);
  assert.equal(validation.textContent, "");
  assert.equal(output.textContent, "");
  assert.equal(input.focused, true);
});

test("AC-013: semantic native controls and visible focus styles support keyboard use", () => {
  const html = fs.readFileSync(path.join(workspaceRoot, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(workspaceRoot, "styles.css"), "utf8");

  assert.match(html, /<label for="term-count">/);
  assert.match(html, /<button type="submit" id="generate-button">Generate<\/button>/);
  assert.match(html, /<button type="button" id="clear-button">Clear<\/button>/);
  assert.match(css, /input:focus-visible,\s*button:focus-visible/);
});

test("AC-014: generating 100 terms completes within 5 seconds", () => {
  const context = loadApplication(undefined);
  const start = performance.now();
  const terms = context.generateFibonacci(100);
  const elapsed = performance.now() - start;

  assert.equal(Array.from(terms).length, 100);
  assert.ok(elapsed < 5000, `elapsed ${elapsed.toFixed(3)}ms`);
});

test("FR-008: approved desktop and mobile viewport rules are present", () => {
  const html = fs.readFileSync(path.join(workspaceRoot, "index.html"), "utf8");
  const css = fs.readFileSync(path.join(workspaceRoot, "styles.css"), "utf8");

  assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  assert.match(css, /@media \(max-width: 600px\)/);
});

test("DOM boundary: missing controls cause a bounded initialization return", () => {
  const dom = {
    querySelector() {
      return null;
    },
  };

  assert.doesNotThrow(() => loadApplication(dom));
});
