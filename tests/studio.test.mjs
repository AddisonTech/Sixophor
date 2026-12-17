import { createHash, randomBytes } from "node:crypto";
import test from "node:test";
import assert from "node:assert/strict";
import { POST } from "../app/api/portal/route.ts";
import { recommendations } from "../lib/recommendations.ts";

const request = (code) =>
  POST(
    new Request("https://example.com/api/portal", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code }),
    }),
  );

test("Project codes reveal only the matching record and HTTPS deliverables", async (t) => {
  const original = process.env.SIXOPHOR_PROJECTS;
  t.after(() => {
    if (original === undefined) delete process.env.SIXOPHOR_PROJECTS;
    else process.env.SIXOPHOR_PROJECTS = original;
  });
  const code = randomBytes(32).toString("hex");
  const hash = createHash("sha256").update(code).digest("hex");
  const expected = {
    name: "Test",
    updated: "Today",
    milestones: [{ title: "Design", status: "In review" }],
    deliverables: [{ title: "Design", url: "https://example.com/design" }],
  };
  process.env.SIXOPHOR_PROJECTS = JSON.stringify({
    [hash]: {
      ...expected,
      internal: "Hidden",
      deliverables: [
        ...expected.deliverables,
        { title: "Unusable", url: "invalid" },
        { title: "Unencrypted", url: "http://example.com" },
      ],
    },
    [randomBytes(32).toString("hex")]: { name: "Another project" },
  });
  for (const bad of ["", hash, {}, null, randomBytes(32).toString("hex")]) {
    const r = await request(bad);
    assert.equal(r.status, 403);
    assert.match(r.headers.get("Cache-Control"), /no-store/);
  }
  const result = await request(code);
  assert.equal(result.status, 200);
  assert.match(result.headers.get("Cache-Control"), /no-store/);
  assert.deepEqual(await result.json(), expected);
  delete process.env.SIXOPHOR_PROJECTS;
  assert.equal((await request(code)).status, 403);
});

test("Grader skips passed and inapplicable audits", () => {
  assert.deepEqual(
    recommendations({ "image-alt": { score: null }, label: { score: 1 } }),
    [],
  );
});

test("Grader prioritizes the lowest scores and limits advice to three fixes", () => {
  const advice = recommendations({
    label: { score: 0.8 },
    "document-title": { score: 0.6 },
    "image-alt": { score: 0 },
    "color-contrast": { score: 0.4 },
  });
  assert.equal(advice.length, 3);
  assert.match(advice[0], /images/);
  assert.match(advice[1], /contrast/);
  assert.match(advice[2], /title/);
});
