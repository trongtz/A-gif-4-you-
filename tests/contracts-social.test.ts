// T12 contract: letter_state / set_heart / set_save over the real API,
// including ten simultaneous hearts from one visitor (double-click storm).
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { LOCAL_OWNER, newVisitor, noSession, sql } from "./helpers.ts";

test("hearts and saves: shapes, idempotence under parallel calls, readers only", async () => {
  const author = await newVisitor();
  const reader = await newVisitor();
  const stranger = await newVisitor();
  const id = randomUUID();
  sql(`insert into private.letters (id, author_id, body, status, approved_at) values ('${id}', '${author.id}', 'Thư cho bài kiểm tra tim.', 'approved', now())`);
  sql(`insert into private.deliveries (letter_id, recipient_id, request_key) values ('${id}', '${reader.id}', gen_random_uuid())`);
  try {
    assert.deepEqual((await stranger.client.rpc("set_heart", { p_letter: id, p_on: true })).data, { ok: false, code: "not_readable" });
    assert.deepEqual((await reader.client.rpc("letter_state", { p_letter: id })).data, { hearts: 0, hearted: false, saved: false });

    const storm = await Promise.all(Array.from({ length: 10 }, () => reader.client.rpc("set_heart", { p_letter: id, p_on: true })));
    for (const r of storm) assert.deepEqual(r.data, { hearts: 1, hearted: true });
    assert.equal(sql(`select count(*) || '/' || (select heart_count from private.letters where id = '${id}') from private.hearts where letter_id = '${id}'`), "1/1", "one row, count 1");

    assert.deepEqual((await reader.client.rpc("set_save", { p_letter: id, p_on: true })).data, { saved: true });
    assert.deepEqual((await reader.client.rpc("letter_state", { p_letter: id })).data, { hearts: 1, hearted: true, saved: true });
    assert.deepEqual((await noSession().rpc("letter_state", { p_letter: id })).data, { hearts: 1, hearted: false, saved: false }, "in Community now: readable with no session");
    const none = await noSession().rpc("set_heart", { p_letter: id, p_on: true });
    assert.equal(none.data, null);
    assert.ok(none.error, "no session cannot heart");
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${id}'`);
  }
});

test("replies: shapes over the real API, pending until approved, author-only delete", async () => {
  const author = await newVisitor();
  const reader = await newVisitor();
  const other = await newVisitor();
  const id = randomUUID();
  sql(`insert into private.letters (id, author_id, body, status, approved_at) values ('${id}', '${author.id}', 'Thư cho bài kiểm tra hồi âm.', 'approved', now())`);
  sql(`insert into private.deliveries (letter_id, recipient_id, request_key) values ('${id}', '${reader.id}', gen_random_uuid()), ('${id}', '${other.id}', gen_random_uuid())`);
  try {
    assert.deepEqual((await reader.client.rpc("add_reply", { p_letter: id, p_body: "Cảm ơn bạn." })).data, { ok: true, status: "pending" });
    const mine = (await reader.client.rpc("list_replies", { p_letter: id })).data as { ok: boolean; replies: Record<string, unknown>[] };
    assert.equal(mine.ok, true);
    assert.deepEqual(Object.keys(mine.replies[0]).sort(), ["body", "created_at", "id", "mine", "pending"]);
    assert.equal(mine.replies[0].mine, true);
    assert.equal(mine.replies[0].pending, true);
    assert.deepEqual((await other.client.rpc("list_replies", { p_letter: id })).data, { ok: true, replies: [] });
    assert.deepEqual((await other.client.rpc("delete_my_reply", { p_id: mine.replies[0].id })).data, { ok: false, code: "not_found" });
    assert.deepEqual((await reader.client.rpc("delete_my_reply", { p_id: mine.replies[0].id })).data, { ok: true });
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${id}'`);
  }
});

test("reports and counts: shapes over the real API; reporters never shown", async () => {
  const author = await newVisitor();
  const reader = await newVisitor();
  const id = randomUUID();
  sql(`insert into private.letters (id, author_id, body, status, approved_at) values ('${id}', '${author.id}', 'Thư cho bài kiểm tra báo cáo.', 'approved', now())`);
  sql(`insert into private.deliveries (letter_id, recipient_id, request_key) values ('${id}', '${reader.id}', gen_random_uuid())`);
  try {
    assert.deepEqual((await author.client.rpc("report", { p_target_type: "letter", p_target_id: id })).data, { ok: false, code: "not_readable" }, "an author who never received it cannot report it");
    assert.deepEqual((await reader.client.rpc("report", { p_target_type: "letter", p_target_id: id })).data, { ok: true });
    assert.deepEqual((await reader.client.rpc("admin_counts")).data, { ok: false, code: "forbidden" });
    const owner = noSession();
    await owner.auth.signInWithPassword(LOCAL_OWNER);
    const queue = (await owner.rpc("list_open_reports")).data as { ok: boolean; reports: Record<string, unknown>[] };
    const item = queue.reports.find((r) => r.target_id === id);
    assert.ok(item);
    assert.deepEqual(Object.keys(item).sort(), ["body", "count", "first_reported_at", "target_id", "target_type"]);
    assert.ok(!JSON.stringify(queue).includes(reader.id), "the reporter's id never appears");
    const counts = (await owner.rpc("admin_counts")).data as Record<string, unknown>;
    assert.deepEqual(Object.keys(counts).sort(), ["approved_letters", "deliveries", "ok", "open_reports", "pending_letters", "pending_replies"]);
    assert.deepEqual((await owner.rpc("resolve_report", { p_target_type: "letter", p_target_id: id, p_action: "dismiss" })).data, { ok: true });
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${id}'`);
    sql(`update private.reports set resolved_at = now(), resolution = 'dismissed' where target_id = '${id}' and resolved_at is null`);
  }
});
