const test = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("../index");

test("greet returns default greeting", () => {
  assert.equal(greet(), "Hello, World!");
});

test("greet returns custom greeting", () => {
  assert.equal(greet("Jenkins"), "Hello, Jenkins!");
});
