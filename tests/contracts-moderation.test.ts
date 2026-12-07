// T5 contract: owner RPC payloads over the real API, and refusal for a visitor.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { LOCAL_OWNER, newVisitor, noSession, sql } from "./helpers.ts";

async function owner() {
  const client = noSession();
  const { error } = await client.auth.signInWithPassword(LOCAL_OWNER);
  if (error) throw error;
  return client;
}

test("moderation: owner lists, approves and hides with the contract's shapes", async () => {
  const admin = await owner();
  const author = await newVisitor();
  const body = `Thư kiểm duyệt ${randomUUID()}`;
  assert.deepEqual((await author.client.rpc("submit_letter", { p_body: body })).data, { ok: true, status: "pending" });
  const id = sql(`select id from private.letters where body = '${body}'`);
  try {
    const pending = (await admin.rpc("list_pending_letters")).data as { ok: boolean; letters: Record<string, unknown>[] };
    assert.equal(pending.ok, true);
    const item = pending.letters.find((l) => l.id === id);
    assert.ok(item, "the new letter is in the queue");
    assert.deepEqual(Object.keys(item).sort(), ["body", "created_at", "id"]);
    assert.equal(item.body, body);

    assert.deepEqual((await admin.rpc("decide_letter", { p_id: id, p_decision: "approve" })).data, { ok: true, status: "approved" });
    const approved = (await admin.rpc("list_approved_letters")).data as { ok: boolean; letters: Record<string, unknown>[] };
    const listed = approved.letters.find((l) => l.id === id);
    assert.ok(listed);
    assert.deepEqual(Object.keys(listed).sort(), ["approved_at", "body", "id", "recipient_count"]);
    assert.deepEqual((await admin.rpc("hide_letter", { p_id: id })).data, { ok: true });
    assert.deepEqual((await admin.rpc("hide_letter", { p_id: id })).data, { ok: false, code: "invalid_transition" });
    assert.equal(sql(`select count(*) from private.moderation_log where target_id = '${id}'`), "2", "approve + hide, one audit row each");
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${id}'`);
  }
});

test("moderation: a visitor is refused, no session cannot call", async () => {
  const visitor = await newVisitor();
  const id = randomUUID();
  for (const [fn, args] of [["list_pending_letters", {}], ["list_approved_letters", {}], ["decide_letter", { p_id: id, p_decision: "approve" }], ["hide_letter", { p_id: id }]] as const) {
    assert.deepEqual((await visitor.client.rpc(fn, args)).data, { ok: false, code: "forbidden" }, `${fn} refuses a visitor`);
    const anonymous = await noSession().rpc(fn, args);
    assert.equal(anonymous.data, null, `${fn} returns nothing to no session`);
    assert.ok(anonymous.error);
  }
});
