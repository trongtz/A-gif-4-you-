// T17: every P2 RPC, called as visitor A, visitor B and with no session,
// leaks no user id and no pending, rejected or hidden content; owner RPCs
// refuse all three; B sees none of A's memories. AC-12, AC-20, N1.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { newVisitor, noSession, sql } from "./helpers.ts";

const ID_KEYS = /"(author_id|user_id|recipient_id|reporter_id|actor_id|owner_id|email|sub)"\s*:/;

test("P2 leak and authorization probe", async () => {
  const a = await newVisitor();
  const b = await newVisitor();
  const marker = `LEAK2-${randomUUID()}`;
  const text = (kind: string) => `${marker} ${kind} — không được lộ ra.`;
  const letter = randomUUID();
  const hiddenLetter = randomUUID();
  sql(`insert into private.letters (id, author_id, body, status, approved_at, heart_count) values
    ('${letter}', '${a.id}', '${marker} thư công khai của A.', 'approved', now(), 0),
    ('${hiddenLetter}', '${a.id}', '${text("thư bị ẩn")}', 'hidden', now(), 0)`);
  sql(`insert into private.letters (author_id, body, status) values ('${a.id}', '${text("thư chờ duyệt")}', 'pending'), ('${a.id}', '${text("thư bị từ chối")}', 'rejected')`);
  sql(`insert into private.deliveries (letter_id, recipient_id, request_key) values ('${letter}', '${b.id}', gen_random_uuid()), ('${hiddenLetter}', '${b.id}', gen_random_uuid())`);
  sql(`insert into private.replies (letter_id, author_id, body, status) values
    ('${letter}', '${a.id}', '${text("hồi âm chờ duyệt")}', 'pending'),
    ('${letter}', '${a.id}', '${text("hồi âm bị từ chối")}', 'rejected'),
    ('${letter}', '${a.id}', '${text("hồi âm bị ẩn")}', 'hidden'),
    ('${letter}', '${a.id}', '${marker} hồi âm đã duyệt.', 'approved')`);
  try {
    // B hearts, saves and reports the letter they received.
    assert.deepEqual((await b.client.rpc("set_heart", { p_letter: letter, p_on: true })).data, { hearts: 1, hearted: true });
    assert.deepEqual((await b.client.rpc("set_save", { p_letter: letter, p_on: true })).data, { saved: true });
    assert.deepEqual((await b.client.rpc("report", { p_target_type: "letter", p_target_id: letter })).data, { ok: true });

    const userIds = sql("select id from auth.users").split("\n").filter(Boolean);
    const secrets = ["thư bị ẩn", "thư chờ duyệt", "thư bị từ chối", "hồi âm chờ duyệt", "hồi âm bị từ chối", "hồi âm bị ẩn"].map(text);
    const responses: { who: string; fn: string; text: string }[] = [];
    const call = async (who: string, client: SupabaseClient, fn: string, args: Record<string, unknown> = {}) => {
      const { data, error } = await client.rpc(fn, args);
      responses.push({ who, fn, text: JSON.stringify({ data, error }) });
      return { data, error };
    };
    const callers: [string, SupabaseClient][] = [["A", a.client], ["B", b.client], ["none", noSession()]];
    for (const [who, client] of callers) {
      await call(who, client, "community_top");
      for (const id of [letter, hiddenLetter]) {
        await call(who, client, "letter_state", { p_letter: id });
        await call(who, client, "list_replies", { p_letter: id });
      }
      for (const tab of ["received", "saved", "sent", "liked"]) await call(who, client, "my_memories", { p_tab: tab });
      for (const fn of ["list_pending_replies", "list_open_reports", "admin_counts"]) {
        const { data, error } = await call(who, client, fn);
        if (who === "none") assert.ok(error && data === null, `${fn}: no session cannot call it`);
        else assert.deepEqual(data, { ok: false, code: "forbidden" }, `${fn}: visitor ${who} is refused`);
      }
      for (const [fn, args] of [["decide_reply", { p_id: randomUUID(), p_decision: "approve" }], ["hide_reply", { p_id: randomUUID() }], ["resolve_report", { p_target_type: "letter", p_target_id: letter, p_action: "hide" }]] as const) {
        const { data, error } = await call(who, client, fn, args);
        if (who === "none") assert.ok(error && data === null, `${fn}: no session cannot call it`);
        else assert.deepEqual(data, { ok: false, code: "forbidden" }, `${fn}: visitor ${who} is refused`);
      }
    }

    for (const r of responses) {
      for (const id of userIds) assert.ok(!r.text.includes(id), `${r.fn} as ${r.who} leaks a user id`);
      assert.ok(!ID_KEYS.test(r.text), `${r.fn} as ${r.who} returns an identity field`);
      for (const secret of secrets) {
        // A's own sent tab legitimately lists A's pending and rejected letters (and A's own pending reply via list_replies).
        const own = r.who === "A" && ((r.fn === "my_memories" && /thư (chờ duyệt|bị từ chối|bị ẩn)/.test(secret)) || (r.fn === "list_replies" && secret.includes("hồi âm chờ duyệt")));
        if (!own) assert.ok(!r.text.includes(secret), `${r.fn} as ${r.who} leaks: ${secret.slice(marker.length)}`);
      }
    }
    const bMemories = responses.filter((r) => r.who === "B" && r.fn === "my_memories").map((r) => r.text).join(" ");
    assert.ok(!bMemories.includes(text("thư chờ duyệt")) && !bMemories.includes(text("thư bị từ chối")), "B sees none of A's sent letters");
    assert.ok(bMemories.includes(`${marker} thư công khai của A.`), "B sees what B received, saved and liked");
    assert.equal(sql(`select status from private.letters where id = '${letter}'`), "approved", "refused owner calls changed nothing");
    assert.equal(sql(`select count(*) from private.reports where target_id = '${letter}' and resolved_at is null`), "1");
  } finally {
    sql(`update private.letters set status = 'hidden' where body like '${marker}%'`);
    sql(`update private.replies set status = 'hidden' where body like '${marker}%'`);
    sql(`update private.reports set resolved_at = now(), resolution = 'dismissed' where target_id = '${letter}' and resolved_at is null`);
  }
});
