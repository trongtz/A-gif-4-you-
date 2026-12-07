"use server";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export type MemoryTab = "received" | "saved" | "sent" | "liked";
export type MemoryItem = { id: string; body: string; at: string; status?: "pending" | "approved" | "rejected" | "hidden"; recipientCount?: number };
export type MemoriesResult = { status: "ok"; items: MemoryItem[] } | { status: "error" };

const TABS = new Set<MemoryTab>(["received", "saved", "sent", "liked"]);

/** This visitor's own items for one tab. A visitor with no identity yet simply has none: none is created. */
export async function getMemories(tab: MemoryTab): Promise<MemoriesResult> {
  if (!TABS.has(tab)) return { status: "error" };
  try {
    const supabase = await createSupabaseServerClient();
    const { data: claims } = await supabase.auth.getClaims();
    if (!claims?.claims?.sub) return { status: "ok", items: [] };
    const { data, error } = await supabase.rpc("my_memories", { p_tab: tab });
    const items = (data as { ok?: boolean; items?: Record<string, unknown>[] } | null)?.items;
    if (error || !Array.isArray(items)) return { status: "error" };
    return {
      status: "ok",
      items: items.map((i) => ({
        id: String(i.id), body: String(i.body), at: String(i.at),
        ...(typeof i.status === "string" ? { status: i.status as MemoryItem["status"] } : {}),
        ...(typeof i.recipient_count === "number" ? { recipientCount: i.recipient_count } : {}),
      })),
    };
  } catch {
    return { status: "error" };
  }
}
