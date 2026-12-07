"use client";

import { useState } from "react";
import { AnimatePresence } from "motion/react";
import { demoMessages, type WishMessage } from "@/data/demo/messages";
import { WishCard } from "@/components/wishes/WishCard";
import { MessageModal } from "@/components/christmas/MessageModal";

export function HomeWishes() {
  const [selected, setSelected] = useState<WishMessage | null>(null);
  return <><div className="wish-grid home-wish-grid">{demoMessages.slice(0, 3).map((message) => <WishCard key={message.id} message={message} onOpen={() => setSelected(message)} />)}</div><AnimatePresence>{selected && <MessageModal message={selected} onClose={() => setSelected(null)} />}</AnimatePresence></>;
}
