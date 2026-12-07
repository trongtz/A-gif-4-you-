// T6 / AC-8: the 100-recipient cap holds under real concurrency.
// One eligible letter, 150 distinct visitors opening at the same moment:
// exactly 100 receive it and 50 get the empty result.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { newVisitor, sql } from "./helpers.ts";

type Visitor = Awaited<ReturnType<typeof newVisitor>>;

test("150 parallel opens of one letter: exactly 100 deliveries", { timeout: 120_000 }, async () => {
  const author = await newVisitor();
  const letterId = randomUUID();
  // Park every other deliverable letter so this one is the only candidate.
  const parked = sql("update private.letters set status = 'pending' where status = 'approved' returning id").split("\n").filter(Boolean);
  try {
    sql(`insert into private.letters (id, author_id, body, status, approved_at) values ('${letterId}', '${author.id}', 'Lá thư duy nhất cho bài kiểm tra đồng thời.', 'approved', now())`);
    // Sign the visitors in a batch at a time (setup, not under test); the
    // 150 gift opens below still fire at the same instant.
    const visitors: Visitor[] = [];
    for (let i = 0; i < 150; i += 25) visitors.push(...(await Promise.all(Array.from({ length: 25 }, () => newVisitor()))));

    // Docker Desktop's port forwarding on Windows drops a few connections in a
    // 150-request burst ("fetch failed"). A browser would retry with the same
    // request key, so this does too: if the first attempt reached the
    // database, the retry must return the same result, not a second delivery.
    const openWithRetry = async (client: Visitor["client"]) => {
      const key = randomUUID();
      for (let attempt = 1; ; attempt++) {
        const result = await client.rpc("open_gift", { p_request_key: key });
        if (!result.error || !/fetch failed/.test(result.error.message) || attempt === 5) return result;
      }
    };
    const results = await Promise.all(visitors.map(({ client }) => openWithRetry(client)));
    const errors = results.filter((r) => r.error);
    assert.equal(errors.length, 0, `no request errors (${errors[0]?.error?.message ?? ""})`);
    const statuses = results.map((r) => (r.data as { status: string }).status);
    assert.equal(statuses.filter((s) => s === "delivered").length, 100, "exactly 100 delivered");
    assert.equal(statuses.filter((s) => s === "empty").length, 50, "the other 50 got the empty result");
    assert.equal(sql(`select recipient_count from private.letters where id = '${letterId}'`), "100");
    assert.equal(sql(`select count(*) from private.deliveries where letter_id = '${letterId}'`), "100");
  } finally {
    sql(`update private.letters set status = 'hidden' where id = '${letterId}'`);
    if (parked.length) sql(`update private.letters set status = 'approved' where id in (${parked.map((id) => `'${id}'`).join(",")})`);
  }
});
