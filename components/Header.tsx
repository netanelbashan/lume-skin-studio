"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePath } from "@/lib/path";
import { NAV } from "@/lib/site";
import Logo from "./Logo";
import { BashanLink, NoaContact } from "./Demo";

export default function Header() {
  const path = usePath();
  const home = path === "/", task = path === "/booking" || path === "/thanks";
  const menu = useRef<HTMLDialogElement>(null);
  const [hour, setHour] = useState("09:00");
  const [section, setSection] = useState("");

  // השעה בהדר מתקדמת עם האזורים: זה חוט הזהב של האתר
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target as HTMLElement;
        setHour(el.dataset.hour!);
        setSection(el.id);
      }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("[data-hour]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [path]);

  const current = (n: (typeof NAV)[number]) => (path.startsWith(n.href) ? "page" : home && section === n.section ? "true" : undefined);

  return (
    <>
      <div className="strip">
        <p><span className="only-desk">אתר הדגמה של <bdi>Bashan Digital</bdi>. העסק, המחירים וההמלצות הם דוגמה</span><span className="only-phone">אתר הדגמה של <bdi>Bashan Digital</bdi></span></p>
        <BashanLink className="strip-link">רוצה אתר כזה?</BashanLink>
      </div>
      <header className={`head${task ? " task" : ""}`}>
        <Link href="/" className="head-logo" aria-label="LUMÉ, לדף הבית"><Logo label={false} /></Link>
        <span className="hour head-hour" aria-hidden="true">{hour}</span>
        {task ? (
          <Link className="lnk head-exit" href="/">{path === "/thanks" ? "לדף הבית" : "יציאה"}</Link>
        ) : (
          <>
            <nav className="head-nav" aria-label="ראשי">{NAV.map((n) => <Link key={n.href} href={n.href} aria-current={current(n)}>{n.label}</Link>)}</nav>
            <Link className="btn head-cta" href="/booking" data-cta="header">לקביעת תור</Link>
            <button type="button" className="burger" aria-label="פתיחת תפריט" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><i /><i /></button>
          </>
        )}
      </header>
      <dialog ref={menu} className="menu" aria-label="תפריט" onClick={(e) => (e.target as HTMLElement).closest("a, [data-close]") && menu.current?.close()}>
        <div className="menu-top"><Logo className="menu-logo" /><button type="button" data-close className="menu-x" aria-label="סגירת תפריט"><i /><i /></button></div>
        <nav aria-label="תפריט">{NAV.map((n) => <Link key={n.href} href={n.href} aria-current={current(n)}>{n.label}</Link>)}</nav>
        <div className="menu-end"><Link className="btn" href="/booking">לקביעת תור</Link><NoaContact kind="wa" className="lnk">וואטסאפ לנועה</NoaContact></div>
      </dialog>
    </>
  );
}
