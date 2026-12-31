import { test } from "node:test";
import assert from "node:assert/strict";
import { signSession, readRole } from "../src/lib/auth.ts";
import { limited } from "../src/lib/guard.ts";
import { splitRisky } from "../src/lib/highlight.ts";

process.env.AUTH_SECRET = "test-only";

test("sessions reject tampering and expiry", () => {
  const token = signSession("CITIZEN");
  assert.equal(readRole(token), "CITIZEN");
  assert.equal(readRole(token.replace("CITIZEN", "ADMIN")), null);
  assert.equal(readRole(signSession("ADMIN", 0)), null);
});

test("rate limit blocks after the maximum", () => {
  assert.equal(limited("a", 2), false);
  assert.equal(limited("a", 2), false);
  assert.equal(limited("a", 2), true);
});

test("risky phrases are marked and the text is unchanged", () => {
  const text = "Send a processing fee by bKash within 2 hours.";
  const parts = splitRisky(text);
  assert.deepEqual(parts.filter((p) => p.risky).map((p) => p.part), ["processing fee", "bKash", "within 2 hours"]);
  assert.equal(parts.map((p) => p.part).join(""), text);
});
