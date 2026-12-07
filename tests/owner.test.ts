// T4: the seeded local owner signs in with email + password and is the owner;
// a visitor and a wrong password are not. Needs `npm run db:reset` (seed).
import { test } from "node:test";
import assert from "node:assert/strict";
import { LOCAL_OWNER, newVisitor, noSession } from "./helpers.ts";

test("owner sign-in: the seeded owner is the owner", async () => {
  const client = noSession();
  const { error } = await client.auth.signInWithPassword(LOCAL_OWNER);
  assert.equal(error, null);
  const { data, error: rpcError } = await client.rpc("is_owner");
  assert.equal(rpcError, null);
  assert.equal(data, true);
});

test("owner sign-in: a wrong password fails, a visitor and no session are not the owner", async () => {
  const { error } = await noSession().auth.signInWithPassword({ email: LOCAL_OWNER.email, password: "wrong-password-123" });
  assert.ok(error);
  assert.equal((await (await newVisitor()).client.rpc("is_owner")).data, false);
  assert.equal((await noSession().rpc("is_owner")).data, false);
});
