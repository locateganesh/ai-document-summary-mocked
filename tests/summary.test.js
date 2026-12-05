import test from "node:test";
import assert from "node:assert/strict";
import { summarizeWithMock } from "../src/mock-llm.js";

test("returns the first three source sentences", () => {
  const result = summarizeWithMock(
    "Acme revenue increased by 25 percent. The company opened three offices. It hired 40 people. It launched a new product."
  );
  assert.equal(
    result,
    "Acme revenue increased by 25 percent. The company opened three offices. It hired 40 people."
  );
});

test("does not invent content for empty input", () => {
  assert.equal(summarizeWithMock("  "), "No document content was provided.");
});
