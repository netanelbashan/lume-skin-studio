"use client";
import Link from "next/link";
import { usePath } from "@/lib/path";
import { NAV } from "@/lib/site";
import { BashanLink, NoaContact } from "./Demo";
import Logo from "./Logo";
import Stamp from "./Stamp";

export default function Footer() {
  if (usePath() === "/booking") return null;
  return (
    <footer className="foot">
      <div className="foot-cols">
        <div><h2>הקליניקה</h2><p>כתובת לדוגמה, קומה ראשונה<br />תל אביב הישנה</p><p>א׳-ה׳ 09:00-19:00<br />ו׳ 09:00-13:00</p></div>
        <div><h2>באתר</h2><ul>{NAV.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}<li><Link href="/booking">קביעת תור</Link></li></ul></div>
        <div><h2>דברו איתנו</h2><ul><li><NoaContact kind="wa" className="inl">וואטסאפ</NoaContact></li><li><NoaContact kind="tel" className="inl">טלפון</NoaContact></li><li><Link href="/accessibility">הצהרת נגישות</Link></li><li><Link href="/privacy">פרטיות</Link></li><li><Link href="/terms">תנאי ביטול</Link></li></ul></div>
        <div className="foot-b"><h2>האתר הזה</h2><p>הדגמה של <bdi>Bashan Digital</bdi>. העסק, נועה, המחירים וההמלצות פיקטיביים, והתמונות נוצרו ב-AI.</p><BashanLink className="lnk">רוצה אתר כזה לעסק שלך?</BashanLink></div>
        <Stamp className="foot-stamp" />
      </div>
      <Logo className="foot-logo" />
    </footer>
  );
}
