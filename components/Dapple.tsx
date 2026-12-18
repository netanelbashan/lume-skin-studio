"use client";
import { useEffect, useRef, useState } from "react";

/**
 * אור שמש דרך עלים על ההירו. שלוש שכבות (כתמי אור, הילה, צל עלים) שמתנדנדות כל אחת בקצב שלה,
 * וזזות קצת אחרי העכבר כמו שכבות בעומק. נעצר כשההירו מחוץ למסך, ויש כפתור עצירה (תנועה אוטומטית מעל 5 שניות).
 */
export default function Dapple() {
  const ref = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = ref.current;
    const hero = el?.closest<HTMLElement>(".hero");
    if (!el || !hero) return;

    const io = new IntersectionObserver(([e]) => el.classList.toggle("off", !e.isIntersecting));
    io.observe(hero);

    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => io.disconnect();
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty("--mx", x.toFixed(3));
      el.style.setProperty("--my", y.toFixed(3));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.002 ? requestAnimationFrame(tick) : 0;
    };
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    hero.addEventListener("pointermove", move);
    return () => {
      io.disconnect();
      hero.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={ref} className={`dapple${still ? " still" : ""}`} aria-hidden="true">
        <i className="dl dl-shade" />
        <i className="dl dl-glow" />
        <i className="dl dl-flecks" />
      </div>
      <button type="button" className="dapple-stop" aria-pressed={still} onClick={() => setStill((s) => !s)}>
        <span aria-hidden="true" className={still ? "ic-play" : "ic-pause"} />
        {still ? "להחזיר את האור" : "לעצור את האור"}
      </button>
    </>
  );
}
