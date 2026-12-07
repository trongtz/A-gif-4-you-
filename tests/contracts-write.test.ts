// T3 contract: submit_letter's real payloads match plan.md ## Contracts.
// Requires the local seed's wide-open event window (supabase/seed.sql).
import { test } from "node:test";
import assert from "node:assert/strict";
import { newVisitor, noSession } from "./helpers.ts";

test("submit_letter: success and validation payloads", async () => {
  const { client } = await newVisitor();
  const ok = await client.rpc("submit_letter", { p_body: "Một lời nhắn thật dịu dàng." });
  assert.equal(ok.error, null);
  assert.deepEqual(ok.data, { ok: true, status: "pending" });

  assert.deepEqual((await client.rpc("submit_letter", { p_body: "ngắn" })).data, { ok: false, code: "too_short" });
  assert.deepEqual((await client.rpc("submit_letter", { p_body: "x".repeat(501) })).data, { ok: false, code: "too_long" });
});

test("submit_letter: the 6th letter in a day returns daily_limit", async () => {
  const { client } = await newVisitor();
  for (let i = 1; i <= 5; i++) {
    assert.deepEqual((await client.rpc("submit_letter", { p_body: `Lá thư số ${i} gửi đến bạn.` })).data, { ok: true, status: "pending" });
  }
  assert.deepEqual((await client.rpc("submit_letter", { p_body: "Lá thư số 6 gửi đến bạn." })).data, { ok: false, code: "daily_limit" });
});

test("submit_letter: a caller without a session is refused", async () => {
  const { data, error } = await noSession().rpc("submit_letter", { p_body: "Không có phiên đăng nhập." });
  assert.equal(data, null);
  assert.ok(error, "an error is returned");
});
