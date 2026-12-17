"use client";
// רגע החתימה, 13:00. אותן פנים פעמיים: פעם בצל ופעם באור. הקרן היא חלון מוטה ב-30 מעלות
// שמגלה את הגרסה המוארת, והגלילה מזיזה אותה. היא עוצרת על המקום שהטקסט מדבר עליו.
import Image from "next/image";
import { useEffect, useRef } from "react";

const STOPS = [
  { x: 0.74, name: "מצח", text: "כאן רואים קודם כל יובש. אור מהצד מראה אותו לפני שהמראה מראה." },
  { x: 0.635, name: "לחיים", text: "באור יום רואים אם הגוון אחיד, ואיפה זה היה רק צל." },
  { x: 0.545, name: "צוואר", text: "האזור ששוכחים. אני בודקת גם אותו, והוא מקבל טיפול כמו הפנים." },
];
const RATIO = 16 / 9;
const TITLE = "מה רואים כשהאור בא מהצד";

export default function FaceLight() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current!;
    const stage = el.querySelector<HTMLElement>(".face-stage")!;
    const items = [...el.querySelectorAll<HTMLElement>(".face-steps li")];
    const FACE = { x: 0.655, y: 0.6 }; // מרכז הפנים בתמונה
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, cur = -1, step = -1;
    // לפני שהאזור ננעץ האור עוד בדרך פנימה, ואחריו הוא ממשיך החוצה
    const drift = () => {
      const r = el.getBoundingClientRect(), H = innerHeight;
      if (still.matches) return 0;
      return Math.min(1, Math.max(0, r.top / H)) * 0.5 - Math.min(1, Math.max(0, 1 - r.bottom / H)) * 0.5;
    };

    const target = () => {
      const r = el.getBoundingClientRect();
      const run = r.height - innerHeight;
      return run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : 0;
    };
    // שלוש עצירות עם מעבר רך ביניהן
    const at = (p: number) => {
      const t = p * (STOPS.length - 1), i = Math.min(STOPS.length - 2, Math.floor(t)), f = t - i;
      const k = Math.min(1, Math.max(0, (f - 0.22) / 0.56)), s = k * k * (3 - 2 * k);
      return STOPS[i].x + (STOPS[i + 1].x - STOPS[i].x) * s;
    };
    const paint = (p: number) => {
      const W = stage.clientWidth, H = stage.clientHeight;
      if (W < 2 || H < 2) return;
      const iw = Math.max(W, H * RATIO) * (W > 900 ? 1.32 : 1.04), ih = iw / RATIO, stop = at(p), x = stop + drift();
      // בטלפון התמונה רחבה מהמסך, ולכן היא זזה יחד עם הקרן
      const pan = Math.min(0, Math.max(W - iw, W / 2 - (W > 900 ? FACE.x : stop) * iw));
      const iy = Math.min(0, Math.max(H - ih, H * 0.5 - FACE.y * ih));
      const bw = Math.min(W * 0.42, Math.max(140, W * 0.17));
      const s = stage.style;
      s.setProperty("--sw", `${W}px`);
      s.setProperty("--iw", `${iw}px`);
      s.setProperty("--ih", `${ih}px`);
      s.setProperty("--iy", `${iy}px`);
      s.setProperty("--pan", `${pan}px`);
      s.setProperty("--bw", `${bw}px`);
      s.setProperty("--bx", `${x * iw + pan - bw / 2}px`);
      const n = Math.round(p * (STOPS.length - 1));
      if (n !== step) {
        step = n;
        items.forEach((li, i) => li.classList.toggle("on", i === n));
      }
    };
    const loop = () => {
      const t = still.matches ? 0 : target();
      cur = cur < 0 || still.matches ? t : cur + (t - cur) * 0.14;
      if (Math.abs(t - cur) < 0.0004) cur = t;
      paint(cur);
      raf = cur === t ? 0 : requestAnimationFrame(loop);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(loop); };
    cur = still.matches ? 0 : target();
    paint(cur);
    addEventListener("scroll", wake, { passive: true });
    addEventListener("resize", wake);
    still.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", wake);
      removeEventListener("resize", wake);
      still.removeEventListener("change", wake);
    };
  }, []);

  return (
    <section id="light" data-hour="13:00" className="face" ref={root} aria-labelledby="light-h">
      <div className="face-stage">
        <div className="face-img"><Image src="/img/rest-shade.webp" alt="לקוחה שוכבת על מיטת הטיפולים בעיניים עצומות, ופס אור עובר לה על הפנים" fill sizes="(max-width: 900px) 190vw, 134vw" /></div>
        <div className="face-title"><span className="hour">13:00</span><h2 id="light-h">{TITLE}</h2></div>
        {/* בתוך הקרן: אותן פנים מוארות, ואותה כותרת בדיו כהה, כדי שהיא תיקרא גם כשהאור עליה */}
        <div className="face-beam" aria-hidden="true"><div className="face-flat">
          <div className="face-img"><Image src="/img/rest-lit.webp" alt="" fill sizes="(max-width: 900px) 190vw, 134vw" /></div>
          <div className="face-title"><span className="hour">13:00</span><p className="ttl">{TITLE}</p></div>
        </div></div>
        <div className="face-text">
          <ol className="face-steps">
            {STOPS.map((s, i) => <li key={s.name} className={i === 0 ? "on" : ""}><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </div>
    </section>
  );
}
