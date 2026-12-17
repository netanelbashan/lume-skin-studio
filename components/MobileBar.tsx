"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePath } from "@/lib/path";
import { NoaContact } from "./Demo";

/** פס תחתון בטלפון: מופיע אחרי המסך הראשון, ונעלם כשהתורים או הפוטר על המסך. */
export default function MobileBar() {
  const path = usePath();
  const [past, setPast] = useState(false);
  const [at, setAt] = useState(false);
  useEffect(() => {
    setPast(false);
    setAt(false);
    const first = document.querySelector("main > section"), ends = document.querySelectorAll("#book, .foot");
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => {
        if (e.target === first) setPast(!e.isIntersecting && e.boundingClientRect.top < 0);
        else if (e.isIntersecting) seen.add(e.target);
        else seen.delete(e.target);
      });
      setAt(seen.size > 0);
    });
    if (first) io.observe(first);
    ends.forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, [path]);
  if (["/booking", "/thanks", "/quiz"].includes(path)) return null;
  const show = past && !at;
  return (
    <div className={`mbar${show ? " on" : ""}`} inert={!show}>
      <Link className="btn" href={path === "/" ? "#book" : "/booking"} data-cta="mobile-bar">לקביעת תור</Link>
      <NoaContact kind="wa" className="mbar-ic"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 28l2-6a12 12 0 1 1 4 4z" /></svg><span className="sr">וואטסאפ לנועה</span></NoaContact>
      <NoaContact kind="tel" className="mbar-ic"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 4h5l2 7-3 2c1 3 4 6 7 7l2-3 7 2v5c0 2-2 4-4 4C13 27 5 19 4 8c0-2 2-4 4-4z" /></svg><span className="sr">חיוג לקליניקה</span></NoaContact>
    </div>
  );
}
