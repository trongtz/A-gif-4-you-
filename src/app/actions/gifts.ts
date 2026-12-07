"use server";

import { ensureVisitor } from "@/lib/visitor";
import { toGiftResult, type GiftResult } from "@/lib/giftResult";

/**
 * Opens one gift: a random approved letter from someone else. Each call is a
 * new request key, so a click is one delivery; the database enforces the rules.
 */
export async function openGift(): Promise<GiftResult> {
  try {
    const { supabase } = await ensureVisitor();
    const { data, error } = await supabase.rpc("open_gift", { p_request_key: crypto.randomUUID() });
    return toGiftResult(data, error);
  } catch {
    return { status: "error" };
  }
}
