// T17 / N2: open_gift answers in ≤ 1 s at p95 with 1,000 approved letters and
// 10,000 deliveries stored, measured through the real API.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { newVisitor, sql } from "./helpers.ts";

test("N2: open_gift p95 ≤ 1 s at 1,000 letters / 10,000 deliveries", { timeout: 180_000 }, async () => {
  const tag = `perf-${randomUUID().slice(0, 8)}`;
  sql(`insert into auth.users (id, email, is_anonymous) select gen_random_uuid(), '${tag}-' || g || '@test.local', false from generate_series(1, 100) g`);
  sql(`insert into private.letters (author_id, body, status, approved_at)
       select (select id from auth.users where email = '${tag}-1@test.local'), '${tag} lá thư hiệu năng số ' || g, 'approved', now() - g * interval '1 second'
       from generate_series(1, 1000) g`);
  // 10,000 deliveries: the first 100 letters each reached the 100 seeded users.
  sql(`insert into private.deliveries (letter_id, recipient_id, request_key)
       select l.id, u.id, gen_random_uuid()
       from (select id from private.letters where body like '${tag}%' order by body limit 100) l
       cross join (select id from auth.users where email like '${tag}-%') u`);
  sql(`update private.letters set recipient_count = 100 where id in (select letter_id from private.deliveries group by letter_id having count(*) = 100) and body like '${tag}%'`);
  try {
    assert.equal(sql(`select count(*) from private.letters where body like '${tag}%'`), "1000");
    assert.ok(Number(sql("select count(*) from private.deliveries")) >= 10_000);
    const times: number[] = [];
    for (let v = 0; v < 5; v++) {
      const visitor = await newVisitor();
      await visitor.client.rpc("open_gift", { p_request_key: randomUUID() }); // warm the connection
      for (let i = 0; i < 20; i++) {
        const start = performance.now();
        const { data, error } = await visitor.client.rpc("open_gift", { p_request_key: randomUUID() });
        times.push(performance.now() - start);
        assert.equal(error, null);
        assert.equal((data as { status: string }).status, "delivered");
      }
    }
    times.sort((x, y) => x - y);
    const p95 = times[Math.ceil(times.length * 0.95) - 1];
    console.log(`open_gift over ${times.length} calls: p50 ${times[times.length / 2].toFixed(0)} ms, p95 ${p95.toFixed(0)} ms, max ${times.at(-1)!.toFixed(0)} ms`);
    assert.ok(p95 <= 1000, `p95 ${p95.toFixed(0)} ms`);
  } finally {
    sql(`delete from private.letters where body like '${tag}%'`);
    sql(`delete from auth.users where email like '${tag}-%'`);
  }
});
