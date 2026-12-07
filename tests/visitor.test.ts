// T2 / AC-1: a first visit gets an anonymous identity with no sign-up step,
// and the same browser (cookie jar) keeps that identity on the next request.
import { test } from "node:test";
import assert from "node:assert/strict";
import { createServerClient } from "@supabase/ssr";
import { resolveVisitor } from "../src/lib/visitorCore.ts";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

/** A browser's cookie jar, carried from one request to the next. */
function cookieJar() {
  const jar = new Map<string, string>();
  return {
    jar,
    /** A fresh server client per request, exactly as the app builds one. */
    client: () => createServerClient(url, key, {
      cookies: {
        getAll: () => [...jar].map(([name, value]) => ({ name, value })),
        setAll: (cookies) => cookies.forEach(({ name, value }) => (value ? jar.set(name, value) : jar.delete(name))),
      },
    }),
  };
}

test("a first-time visitor gets an anonymous identity without signing up", async () => {
  const browser = cookieJar();
  const id = await resolveVisitor(browser.client());
  assert.match(id, /^[0-9a-f-]{36}$/);
  assert.ok(browser.jar.size > 0, "the session is stored in cookies");
});

test("the same browser keeps the same identity on the next request", async () => {
  const browser = cookieJar();
  const first = await resolveVisitor(browser.client());
  const second = await resolveVisitor(browser.client());
  assert.equal(second, first);
});

test("two different browsers get two different identities", async () => {
  const a = await resolveVisitor(cookieJar().client());
  const b = await resolveVisitor(cookieJar().client());
  assert.notEqual(a, b);
});
