// T7: the openGift action's mapping from the real open_gift payload to what the
// browser receives. Only the contract's fields may pass (AC-12).
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { toGiftResult } from "../src/lib/giftResult.ts";
import { newVisitor, sql } from "./helpers.ts";

test("toGiftResult: a real delivered payload becomes {status, letter:{id, body, approvedAt}}", async () => {
  const author = await newVisitor();
  const reader = await newVisitor();
  const letterId = randomUUID();
  const parked = sql("update private.letters set status = 'pending' where status = 'approved' returning id").split("\n").filter(Boolean);
  try {
    sql(`insert into private.letters (id, author_id, body, status, approved_at) values ('${letterId}', '${author.id}', 'Một lá thư thật cho người lạ.', 'approved', now())`);
    const { data, error } = await reader.client.rpc("open_gift", { p_request_key: randomUUID() });
    const result = toGiftResult(data, error);
    assert.equal(result.status, "delivered");
    if (result.status !== "delivered") return;
    assert.deepEqual(Object.keys(result.letter).sort(), ["approvedAt", "body", "id"]);
    assert.equal(result.letter.id, letterId);
    assert.equal(result.letter.body, "Một lá thư thật cho người lạ.");
    assert.ok(!Number.isNaN(Date.parse(result.letter.approvedAt)));

    const { data: empty, error: emptyError } = await reader.client.rpc("open_gift", { p_request_key: randomUUID() });
    assert.deepEqual(toGiftResult(empty, emptyError), { status: "empty" });
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${letterId}'`);
    if (parked.length) sql(`update private.letters set status = 'approved' where id in (${parked.map((id) => `'${id}'`).join(",")})`);
  }
});

test("toGiftResult: refusals pass through, anything else is an error, extra fields never leak", () => {
  assert.deepEqual(toGiftResult({ status: "closed" }, null), { status: "closed" });
  assert.deepEqual(toGiftResult({ status: "rate_limited" }, null), { status: "rate_limited" });
  assert.deepEqual(toGiftResult(null, { message: "boom" }), { status: "error" });
  assert.deepEqual(toGiftResult({ status: "weird" }, null), { status: "error" });
  assert.deepEqual(toGiftResult({ status: "delivered" }, null), { status: "error" }, "delivered without a letter is an error");
  const leaky = toGiftResult({ status: "delivered", author_id: "x", letter: { id: "a", body: "b", approved_at: "2026-12-10T00:00:00Z", author_id: "secret" } }, null);
  assert.deepEqual(leaky, { status: "delivered", letter: { id: "a", body: "b", approvedAt: "2026-12-10T00:00:00Z" } });
});
