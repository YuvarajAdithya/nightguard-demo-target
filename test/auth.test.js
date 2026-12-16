import test from "node:test";
import assert from "node:assert/strict";
import { mergeUserConfig, fetchSessionToken } from "../src/server.js";

test("merges user config safely", () => {
  const res = mergeUserConfig({ theme: "dark" }, { role: "viewer" });
  assert.equal(res.theme, "dark");
  assert.equal(res.role, "viewer");
});

// Intentionally flaky timing test (~25-35% failure rate due to tight race threshold)
test("authentication_timeout_flaky", async () => {
  const jitter = Math.floor(Math.random() * 45);
  const start = Date.now();
  const res = await fetchSessionToken(25 + jitter);
  const elapsed = Date.now() - start;
  assert.equal(res.ok, true);
  assert.ok(elapsed < 55, `Session token timed out: ${elapsed}ms`);
});
