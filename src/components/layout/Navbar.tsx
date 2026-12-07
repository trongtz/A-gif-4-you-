"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Cây điều ước" },
  { href: "/community", label: "Cộng đồng" },
  { href: "/memories", label: "Kỷ niệm" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="The Wish Tree — Trang chủ" onClick={() => setOpen(false)}>
        <span className="brand-mark" aria-hidden="true"><svg viewBox="0 0 30 34"><path d="M15 2 9 10l4-1-7 9 5-1-7 9 9-2 2-2 2 2 9 2-7-9 5 1-7-9 4 1z"/><path d="M14 25h3v7h-3z"/><path d="m15 1 1 3 3 .5-3 1.2-.8 3-1-3-3-.8 3-1z"/></svg></span>
        <span className="brand-name">The Wish <b>Tree</b><small>A little wish, a little warmth.</small></span>
      </Link>
      <button className="mobile-menu-button" aria-label={open ? "Đóng menu" : "Mở menu"} aria-expanded={open} onClick={() => setOpen((value) => !value)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
      <nav className={`main-nav ${open ? "nav-open" : ""}`} aria-label="Điều hướng chính">
        {links.map((link) => <Link key={link.href} className={pathname === link.href ? "active" : ""} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
        <Link className="nav-write" href="/write" onClick={() => setOpen(false)}>Gửi lời ước <span aria-hidden="true">↗</span></Link>
      </nav>
    </header>
  );
}
