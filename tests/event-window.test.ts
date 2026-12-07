// T9: event-window helpers and the event_window / set_event_window contracts.
import { test } from "node:test";
import assert from "node:assert/strict";
import { eventPhase, hcmLocalToIso, isoToHcmLocal, nextBoundaryMs } from "../src/lib/eventWindow.ts";
import { getEventWindow } from "../src/lib/publicStats.ts";
import { LOCAL_OWNER, newVisitor, noSession } from "./helpers.ts";

const window = { opensAt: "2026-12-10T00:00:00+07:00", closesAt: "2026-12-26T23:59:59+07:00" };

test("eventPhase: before, open (inclusive), after; unknown window counts as open", () => {
  assert.equal(eventPhase(window, Date.parse("2026-12-09T23:59:59+07:00")), "before");
  assert.equal(eventPhase(window, Date.parse("2026-12-10T00:00:00+07:00")), "open");
  assert.equal(eventPhase(window, Date.parse("2026-12-26T23:59:59+07:00")), "open");
  assert.equal(eventPhase(window, Date.parse("2026-12-27T00:00:00+07:00")), "after");
  assert.equal(eventPhase(null, Date.now()), "open", "the server still enforces the window");
});

test("nextBoundaryMs: time to the next change, null after the end", () => {
  assert.equal(nextBoundaryMs(window, Date.parse("2026-12-09T23:59:00+07:00")), 60_000);
  assert.equal(nextBoundaryMs(window, Date.parse("2026-12-26T23:59:00+07:00")), 59_001, "closes at 23:59:59, after from the next millisecond");
  assert.equal(nextBoundaryMs(window, Date.parse("2026-12-28T00:00:00+07:00")), null);
});

test("Asia/Ho_Chi_Minh local time round-trips through ISO", () => {
  assert.equal(hcmLocalToIso("2026-12-10T00:00"), "2026-12-10T00:00:00+07:00");
  assert.equal(hcmLocalToIso("2026-12-10 00:00"), null, "only the datetime-local format is accepted");
  assert.equal(hcmLocalToIso("2026-13-10T00:00"), null);
  assert.equal(isoToHcmLocal("2026-12-09T17:00:00Z"), "2026-12-10T00:00");
  assert.equal(isoToHcmLocal("2026-12-26T16:59:59+00:00"), "2026-12-26T23:59");
});

test("event_window is public and set_event_window is owner-only (real API)", async () => {
  const current = await getEventWindow();
  assert.ok(current && !Number.isNaN(Date.parse(current.opensAt)) && !Number.isNaN(Date.parse(current.closesAt)));
  const raw = (await noSession().rpc("event_window")).data as Record<string, unknown>;
  assert.deepEqual(Object.keys(raw).sort(), ["closes_at", "opens_at"]);

  const visitor = await newVisitor();
  assert.deepEqual((await visitor.client.rpc("set_event_window", { p_opens_at: current.opensAt, p_closes_at: current.closesAt })).data, { ok: false, code: "forbidden" });

  const owner = noSession();
  await owner.auth.signInWithPassword(LOCAL_OWNER);
  assert.deepEqual((await owner.rpc("set_event_window", { p_opens_at: current.closesAt, p_closes_at: current.opensAt })).data, { ok: false, code: "invalid_range" });
  assert.deepEqual((await owner.rpc("set_event_window", { p_opens_at: raw.opens_at, p_closes_at: raw.closes_at })).data, { ok: true }, "re-saving the same window works");
});
