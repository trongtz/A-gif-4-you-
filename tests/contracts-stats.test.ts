// T8 contract: public_stats → { approved_letters: number }, readable with no session.
import { test } from "node:test";
import assert from "node:assert/strict";
import { noSession } from "./helpers.ts";
import { getPublicStats } from "../src/lib/publicStats.ts";

test("public_stats: anyone gets exactly { approved_letters }", async () => {
  const { data, error } = await noSession().rpc("public_stats");
  assert.equal(error, null);
  assert.deepEqual(Object.keys(data as object), ["approved_letters"]);
  assert.equal(typeof (data as { approved_letters: unknown }).approved_letters, "number");
});

test("getPublicStats: reads the real count, and returns null when the server is unreachable", async () => {
  const live = await getPublicStats();
  assert.ok(live && Number.isInteger(live.approvedLetters) && live.approvedLetters >= 0);
  assert.equal(await getPublicStats({ url: "http://127.0.0.1:9", key: "sb_publishable_x" }), null);
});
