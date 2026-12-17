import test from "node:test";
import assert from "node:assert/strict";
import { entries, pathFor, labels } from "../lib/field-notes.ts";
import { plans } from "../lib/plans.ts";

test("Search pages have distinct paths and metadata", () => {
  for (const values of [
    entries.map(pathFor),
    entries.map((e) => e.title),
    entries.map((e) => e.description),
  ]) {
    assert.equal(new Set(values).size, entries.length);
    assert.ok(values.every((v) => v.trim().length > 0));
  }
  for (const page of entries) {
    assert.match(pathFor(page), /^\/(services|labs|guides)\/[a-z0-9-]+$/);
    assert.ok(Object.hasOwn(plans, page.plan));
  }
});

test("Related pages and action links resolve to published content", () => {
  const known = new Set([
    ...entries.map(pathFor),
    "/restaurants",
    "/shops",
    "/contractors",
    "/grader",
    "/",
    "/plan",
    "/portal",
    "/demos/bistro",
    "/demos/contractor",
    "/demos/shop",
  ]);
  for (const page of entries) {
    for (const path of page.related) {
      assert.ok(known.has(path) && labels[path], path);
      assert.notEqual(path, pathFor(page));
    }
    const action = new URL(page.action[1], "https://sixophor.com");
    assert.equal(action.protocol, "https:");
    if (action.hostname === "sixophor.com")
      assert.ok(known.has(action.pathname), action.pathname);
    if (action.searchParams.has("design"))
      assert.ok(Object.hasOwn(plans, action.searchParams.get("design")));
  }
});
