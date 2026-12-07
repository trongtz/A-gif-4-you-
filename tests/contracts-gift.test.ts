// T6 contract: open_gift's real payloads match plan.md ## Contracts,
// including idempotency on a retried request key (AC-10).
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { newVisitor, noSession, sql } from "./helpers.ts";

test("open_gift: delivered shape, idempotent retry, then empty", async () => {
  const author = await newVisitor();
  const reader = await newVisitor();
  const letterId = randomUUID();
  const parked = sql("update private.letters set status = 'pending' where status = 'approved' returning id").split("\n").filter(Boolean);
  try {
    sql(`insert into private.letters (id, author_id, body, status, approved_at) values ('${letterId}', '${author.id}', 'Lá thư cho bài kiểm tra hợp đồng.', 'approved', now())`);
    const key = randomUUID();
    const first = await reader.client.rpc("open_gift", { p_request_key: key });
    assert.equal(first.error, null);
    const delivered = first.data as { status: string; letter: Record<string, unknown> };
    assert.equal(delivered.status, "delivered");
    assert.deepEqual(Object.keys(delivered.letter).sort(), ["approved_at", "body", "id"]);
    assert.equal(delivered.letter.id, letterId);
    assert.equal(delivered.letter.body, "Lá thư cho bài kiểm tra hợp đồng.");
    assert.ok(!Number.isNaN(Date.parse(String(delivered.letter.approved_at))), "approved_at is an ISO timestamp");

    const retry = await reader.client.rpc("open_gift", { p_request_key: key });
    assert.deepEqual(retry.data, first.data, "a retried request returns the same letter");
    assert.equal(sql(`select count(*) from private.deliveries where recipient_id = '${reader.id}'`), "1", "and records no second delivery");

    assert.deepEqual((await reader.client.rpc("open_gift", { p_request_key: randomUUID() })).data, { status: "empty" });
    assert.deepEqual((await author.client.rpc("open_gift", { p_request_key: randomUUID() })).data, { status: "empty" }, "an author never receives their own letter");
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${letterId}'`);
    if (parked.length) sql(`update private.letters set status = 'approved' where id in (${parked.map((id) => `'${id}'`).join(",")})`);
  }
});

test("open_gift: a caller without a session is refused", async () => {
  const { data, error } = await noSession().rpc("open_gift", { p_request_key: randomUUID() });
  assert.equal(data, null);
  assert.ok(error);
});
