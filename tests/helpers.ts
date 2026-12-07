import { execFileSync } from "node:child_process";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const url = process.env.NEXT_PUBLIC_SUPABASE_URL!;
export const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!;

/** A brand-new anonymous visitor, as a browser would be on first action. */
export async function newVisitor(): Promise<{ client: SupabaseClient; id: string }> {
  const client = createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data, error } = await client.auth.signInAnonymously();
  if (error || !data.user) throw error ?? new Error("no user");
  return { client, id: data.user.id };
}

/** A caller with no session at all. */
export function noSession(): SupabaseClient {
  return createClient(url, publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

/**
 * Runs SQL as the database owner in the local stack's container. Test setup
 * only (e.g. approving a letter before the owner tooling exists). Never used
 * by the app.
 */
export function sql(query: string): string {
  return execFileSync("docker", ["exec", "-i", "supabase_db_wish-tree", "psql", "-U", "postgres", "-v", "ON_ERROR_STOP=1", "-qtA"], { input: query, encoding: "utf8" }).trim();
}

/** The development-only owner created by supabase/seed.sql. Never exists in production. */
export const LOCAL_OWNER = { email: "owner@wish-tree.local", password: "local-owner-password" };
