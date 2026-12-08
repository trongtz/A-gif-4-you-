// The owner changes their own password from /admin: the current password is
// checked first, the new one must be 12+ characters, and only an owner may do it.
import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { changeOwnerPassword } from "../src/lib/ownerPassword.ts";
import { newVisitor, noSession, sql } from "./helpers.ts";

async function newOwner(password: string) {
  const email = `owner-${randomUUID().slice(0, 8)}@test.local`;
  const client = noSession();
  const { data, error } = await client.auth.signUp({ email, password });
  assert.equal(error, null);
  sql(`insert into private.owners (user_id) values ('${data.user!.id}')`);
  return { client, email, id: data.user!.id };
}

test("changeOwnerPassword: the owner changes it; the old one stops working", async () => {
  const owner = await newOwner("old-password-1234");
  try {
    assert.deepEqual(await changeOwnerPassword(owner.client, "old-password-1234", "new-password-5678"), { ok: true });
    assert.ok((await noSession().auth.signInWithPassword({ email: owner.email, password: "old-password-1234" })).error, "old password refused");
    assert.equal((await noSession().auth.signInWithPassword({ email: owner.email, password: "new-password-5678" })).error, null, "new password works");
  } finally {
    sql(`delete from private.owners where user_id = '${owner.id}'`);
  }
});

test("changeOwnerPassword: wrong current, too short, unchanged, and non-owners are refused", async () => {
  const owner = await newOwner("keep-password-1234");
  try {
    assert.deepEqual(await changeOwnerPassword(owner.client, "not-my-password-0", "another-password-99"), { ok: false, code: "wrong_current" });
    assert.deepEqual(await changeOwnerPassword(owner.client, "keep-password-1234", "short-pw"), { ok: false, code: "too_short" });
    assert.deepEqual(await changeOwnerPassword(owner.client, "keep-password-1234", "keep-password-1234"), { ok: false, code: "unchanged" });
    assert.equal((await noSession().auth.signInWithPassword({ email: owner.email, password: "keep-password-1234" })).error, null, "password unchanged after refusals");
  } finally {
    sql(`delete from private.owners where user_id = '${owner.id}'`);
  }
  const visitor = await newVisitor();
  assert.deepEqual(await changeOwnerPassword(visitor.client, "anything-at-all-1", "another-password-99"), { ok: false, code: "forbidden" });
  assert.deepEqual(await changeOwnerPassword(noSession(), "anything-at-all-1", "another-password-99"), { ok: false, code: "forbidden" });
});
