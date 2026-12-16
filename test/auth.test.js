import test from "node:test";
import assert from "node:assert/strict";
import { mergeUserConfig, fetchSessionToken } from "../src/server.js";

test("merges user config safely", () => {
  const res = mergeUserConfig({ theme: "dark" }, { role: "viewer" });
  assert.equal(res.theme, "dark");
  assert.equal(res.role, "viewer");
});

test("authentication_timeout_flaky", async () => {
  const res = await fetchSessionToken(10);
  assert.equal(res.ok, true);
});
