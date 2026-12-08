// T3 contract: submit_letter's real payloads match plan.md ## Contracts.
// Requires the local seed's wide-open event window (supabase/seed.sql).
import { test } from "node:test";
import assert from "node:assert/strict";
import { newVisitor, noSession, sql } from "./helpers.ts";

test("submit_letter: success and validation payloads", async () => {
  const { client } = await newVisitor();
  const ok = await client.rpc("submit_letter", { p_body: "Một lời nhắn thật dịu dàng." });
  assert.equal(ok.error, null);
  assert.deepEqual(ok.data, { ok: true, status: "pending" });

  assert.deepEqual((await client.rpc("submit_letter", { p_body: "ngắn" })).data, { ok: false, code: "too_short" });
  assert.deepEqual((await client.rpc("submit_letter", { p_body: "x".repeat(501) })).data, { ok: false, code: "too_long" });
});

test("submit_letter: there is no daily limit (8 in a row are all accepted)", async () => {
  const { client, id } = await newVisitor();
  try {
    for (let i = 1; i <= 8; i++) {
      assert.deepEqual((await client.rpc("submit_letter", { p_body: `Lá thư số ${i} gửi đến bạn.` })).data, { ok: true, status: "pending" });
    }
  } finally {
    sql(`update private.letters set status = 'rejected' where author_id = '${id}'`); // keep the owner's queue small for other tests
  }
});

test("submit_letter: the 31st letter within one minute returns too_fast", async () => {
  const { client, id } = await newVisitor();
  sql(`insert into private.letters (author_id, body) select '${id}', 'Lá thư nhanh số ' || g from generate_series(1, 30) g`);
  try {
    assert.deepEqual((await client.rpc("submit_letter", { p_body: "Lá thư thứ 31 trong một phút." })).data, { ok: false, code: "too_fast" });
  } finally {
    sql(`update private.letters set status = 'rejected' where author_id = '${id}'`);
  }
});

test("submit_letter: a caller without a session is refused", async () => {
  const { data, error } = await noSession().rpc("submit_letter", { p_body: "Không có phiên đăng nhập." });
  assert.equal(data, null);
  assert.ok(error, "an error is returned");
});
