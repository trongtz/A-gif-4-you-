// T10: every P1 RPC, called as visitor A, visitor B and with no session,
// leaks no user id and no pending/rejected/hidden letter, and every owner RPC
// refuses all three. AC-5, AC-12, N1.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { newVisitor, noSession, sql } from "./helpers.ts";

const ID_KEYS = /"(author_id|user_id|recipient_id|reporter_id|actor_id|owner_id|email|sub)"\s*:/;
const OWNER_RPCS: [string, Record<string, unknown>][] = [
  ["list_pending_letters", {}],
  ["list_approved_letters", {}],
  ["decide_letter", { p_id: randomUUID(), p_decision: "approve" }],
  ["hide_letter", { p_id: randomUUID() }],
  ["set_event_window", { p_opens_at: "2026-12-10T00:00:00+07:00", p_closes_at: "2026-12-26T23:59:59+07:00" }],
];

test("P1 leak and authorization probe", async () => {
  const a = await newVisitor();
  const b = await newVisitor();
  const marker = `LEAK-${randomUUID()}`;
  const body = (kind: string) => `${marker} ${kind} — nội dung không được lộ ra.`;
  const parked = sql("update private.letters set status = 'pending' where status = 'approved' returning id").split("\n").filter(Boolean);
  try {
    // A writes one letter through the API (pending); the others are set up in each state.
    assert.deepEqual((await a.client.rpc("submit_letter", { p_body: body("pending") })).data, { ok: true, status: "pending" });
    sql(`insert into private.letters (author_id, body, status, approved_at, decided_at) values
      ('${a.id}', '${body("approved")}', 'approved', now(), now()),
      ('${a.id}', '${body("rejected")}', 'rejected', null, now()),
      ('${a.id}', '${body("hidden")}', 'hidden', now(), now())`);
    const userIds = sql("select id from auth.users").split("\n").filter(Boolean);
    const secrets = [body("pending"), body("rejected"), body("hidden")];

    const responses: { who: string; fn: string; text: string }[] = [];
    const call = async (who: string, client: SupabaseClient, fn: string, args: Record<string, unknown> = {}) => {
      const { data, error } = await client.rpc(fn, args);
      responses.push({ who, fn, text: JSON.stringify({ data, error }) });
      return { data, error };
    };
    const callers: [string, SupabaseClient][] = [["A", a.client], ["B", b.client], ["none", noSession()]];

    for (const [who, client] of callers) {
      await call(who, client, "public_stats");
      await call(who, client, "event_window");
      await call(who, client, "is_owner");
      await call(who, client, "submit_letter", { p_body: `${marker} probe by ${who}, một lá thư thử.` });
      for (let i = 0; i < 3; i++) await call(who, client, "open_gift", { p_request_key: randomUUID() });
      for (const [fn, args] of OWNER_RPCS) {
        const { data, error } = await call(who, client, fn, args);
        if (who === "none") assert.ok(error && data === null, `${fn}: no session cannot call it`);
        else assert.deepEqual(data, { ok: false, code: "forbidden" }, `${fn}: visitor ${who} is refused`);
      }
    }

    // B received A's approved letter; A never received their own.
    const gifts = responses.filter((r) => r.fn === "open_gift").map((r) => ({ who: r.who, letter: (JSON.parse(r.text).data as { letter?: { body: string } } | null)?.letter?.body }));
    assert.ok(gifts.some((g) => g.who === "B" && g.letter === body("approved")), "B receives the approved letter");
    assert.ok(!gifts.some((g) => g.who === "A" && g.letter === body("approved")), "A never receives their own letter");

    for (const r of responses) {
      for (const id of userIds) assert.ok(!r.text.includes(id), `${r.fn} as ${r.who} leaks a user id`);
      assert.ok(!ID_KEYS.test(r.text), `${r.fn} as ${r.who} returns an identity field: ${r.text.slice(0, 200)}`);
      for (const secret of secrets) assert.ok(!r.text.includes(secret), `${r.fn} as ${r.who} leaks an unpublished letter`);
    }

    // Owner RPCs changed nothing.
    assert.equal(sql(`select count(*) from private.moderation_log where created_at > now() - interval '1 minute' and actor_id in ('${a.id}', '${b.id}')`), "0");
    assert.equal(sql(`select status from private.letters where body = '${body("pending")}'`), "pending");
    assert.equal(responses.length, 3 * 12, `probed ${responses.length} responses`);
  } finally {
    sql(`update private.letters set status = 'hidden' where body like '${marker}%' and status <> 'hidden'`);
    if (parked.length) sql(`update private.letters set status = 'approved' where id in (${parked.map((id) => `'${id}'`).join(",")})`);
  }
});
