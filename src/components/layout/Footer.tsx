import Link from "next/link";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Link href="/" className="footer-brand">The Wish <b>Tree</b><span>✦</span></Link>
        <p>Một lời ước nhỏ, một chút ấm áp dành cho nhau.</p>
        <div className="footer-links"><Link href="/community">Cộng đồng</Link><Link href="/memories">Kỷ niệm</Link><Link href="/write">Gửi lời ước</Link></div>
        <small>© 2026 The Wish Tree · Made for a softer winter</small>
      </div>
    </footer>
  );
}
