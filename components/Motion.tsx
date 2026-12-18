"use client";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

/**
 * מפת התנועה של האתר. כל אזור נכנס פעם אחת, בתנועה שקשורה למה שיש בו, ואז שקט:
 * כותרות עולות שורה-שורה, תמונות נחשפות בקרן של 30°, מספרים סופרים, ציר הביקור נמתח,
 * החתימה נכתבת, המילים בהמלצה מתבהרות, ושכבות זזות בעומק בגלילה.
 * הכל בתוך prefers-reduced-motion: no-preference. בלי זה האתר נשאר בדיוק כמו שהיה.
 */

const OK = "(prefers-reduced-motion: no-preference)";
const DESK = "(min-width: 901px)";
const EASE = "expo.out";
// הקרן של המותג: קצה של 30°, מימין לשמאל, כמו האור שחוצה את הלוגו
const SHUT = "polygon(160% 0%, 100% 0%, 100% 100%, 100% 100%)";
const OPEN = "polygon(0% 0%, 100% 0%, 100% 100%, -60% 100%)";
// טקסט ש-React מרנדר מחדש (תור, שאלון, סינון, מדף) לא מפרקים לשורות
const LIVE = ".book, .quiz, .ticket, .zig, .shelf, .v, form, .face, .sr, .words, .faq, .all-q, [data-m=no]";

const all = (s: string) => Array.from(document.querySelectorAll<HTMLElement>(s));
const once = (trigger: Element, start = "top 86%") => ({ trigger, start, once: true });

/** כותרת שעולה מתוך מסכה, שורה אחרי שורה */
function rise(el: HTMLElement, delay = 0, now = false) {
  SplitText.create(el, {
    type: "lines",
    mask: "lines",
    linesClass: "m-line",
    wordDelimiter: " ", // רק רווח רגיל. &nbsp; בכותרות מחזיק מילים יחד
    autoSplit: true,
    onSplit: (self) =>
      gsap.from(self.lines, { yPercent: 112, duration: 1.2, ease: EASE, stagger: 0.09, delay, scrollTrigger: now ? undefined : once(el, "top 90%") }),
  });
}

/** שורות או כרטיסים שעולים אחד אחרי השני */
function stack(sel: string, y = 36) {
  ScrollTrigger.batch(sel, {
    start: "top 90%",
    once: true,
    onEnter: (els) => gsap.from(els, { y, autoAlpha: 0, duration: 1, ease: EASE, stagger: 0.08, clearProps: "transform,opacity,visibility" }),
  });
}

/** תמונה שנחשפת בקרן אור */
function wipe(img: HTMLElement, trigger: Element = img) {
  gsap.fromTo(img, { clipPath: SHUT }, { clipPath: OPEN, duration: 1.5, ease: "power3.inOut", scrollTrigger: once(trigger), clearProps: "clipPath" });
}

/** תמונה שזזה לאט יותר מהדף. המסגרת שלה חותכת (cut או overflow) */
function depth(img: HTMLElement, amount = 7) {
  gsap.set(img, { scale: 1 + (amount * 2.4) / 100 });
  gsap.fromTo(img, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: img.parentElement!, start: "top bottom", end: "bottom top", scrub: true } });
}

/** מספר בתחילת הטקסט שסופר מאפס */
function count(el: HTMLElement) {
  const node = el.firstChild;
  if (node?.nodeType !== 3) return;
  el.dataset.count ??= node.textContent!; // ריצה שנייה (StrictMode, חזרה לעמוד) קוראת את המקור ולא את ה-0
  const m = el.dataset.count.match(/^(\d+)([\s\S]*)$/);
  if (!m) return;
  const to = Number(m[1]), rest = m[2], o = { v: 0 };
  node.textContent = `0${rest}`;
  gsap.to(o, { v: to, duration: 1.6, ease: "power2.out", scrollTrigger: once(el, "top 92%"), onUpdate: () => { node.textContent = `${Math.round(o.v)}${rest}`; } });
}

function home(mm: gsap.MatchMedia) {
  // 09:00 הירו. אחרי הלואודר, או מיד בביקור חוזר
  const d = document.documentElement.classList.contains("seen") ? 0.15 : 1.45;
  const h1 = document.querySelector<HTMLElement>(".hero h1");
  if (h1) { gsap.set(h1, { visibility: "visible" }); rise(h1, d, true); }
  gsap.fromTo(".hero-go > *", { y: 26, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1.1, ease: EASE, stagger: 0.12, delay: d + 0.5 });
  gsap.fromTo(".hero-hours, .dapple-stop", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.8, delay: d + 0.9 });
  const out = { trigger: ".hero", start: "top top", end: "bottom top", scrub: true };
  gsap.to(".hero-img img", { yPercent: 12, ease: "none", scrollTrigger: out });
  mm.add(DESK, () => { gsap.to(".hero-text", { y: -90, ease: "none", scrollTrigger: out }); });

  // 10:00 החדר נפתח מתוך קרן צרה, לפי הגלילה
  const room = document.querySelector<HTMLElement>(".why-img img");
  if (room) gsap.fromTo(room,
    { clipPath: "polygon(60% 0%, 72% 0%, 52% 100%, 40% 100%)", scale: 1.25 },
    { clipPath: "polygon(-60% 0%, 160% 0%, 160% 100%, -60% 100%)", scale: 1, ease: "none", scrollTrigger: { trigger: room.parentElement!, start: "top 95%", end: "center 50%", scrub: 0.6 } });
  all(".why-facts b").forEach(count);
  stack(".why-facts li");

  // 11:00 רשימת הטיפולים נבנית
  stack(".treats li", 28);

  // 14:00 המספר הגדול של השאלון עולה
  gsap.from(".quiz-n", { yPercent: 30, autoAlpha: 0, duration: 1.4, ease: EASE, scrollTrigger: once(document.querySelector(".quiz-sec")!, "top 70%"), clearProps: "transform,opacity,visibility" });

  // 15:00 ציר הביקור נמתח, והשלבים נדלקים לאורכו
  const line = document.querySelector<HTMLElement>(".line");
  if (line) {
    mm.add("(min-width: 1101px)", () => {
      const tl = gsap.timeline({ scrollTrigger: once(line, "top 80%") });
      tl.fromTo(line, { "--draw": 0 }, { "--draw": 1, duration: 1.8, ease: "power2.inOut" })
        .from(line.children, { y: 34, autoAlpha: 0, duration: 0.9, ease: EASE, stagger: 0.16, clearProps: "transform,opacity,visibility" }, 0.15);
    });
    mm.add("(max-width: 1100px)", () => {
      gsap.fromTo(line, { "--draw": 0 }, { "--draw": 1, ease: "none", scrollTrigger: { trigger: line, start: "top 75%", end: "bottom 75%", scrub: true } });
      stack(".line > li", 30);
    });
  }
  const hands = document.querySelector<HTMLElement>(".line-img img");
  if (hands) depth(hands, 6);

  // 16:00 נועה: הכרטיס עולה מעל התמונה, והחתימה נכתבת
  const noa = document.querySelector<HTMLElement>(".noa-img img");
  if (noa) depth(noa, 7);
  gsap.fromTo(".noa-card", { y: 140 }, { y: 0, ease: "none", scrollTrigger: { trigger: ".noa", start: "top bottom", end: "top 25%", scrub: true } });

  // 17:00 המלצות נשארות שקטות וקריאות (הוכחה לא נכנסת בתנועה). רק הפשתן זז בעומק
  const towel = document.querySelector<HTMLElement>(".words-img img");
  if (towel) depth(towel, 12);

  // 18:00 המדף מתקרב, המוצרים נערמים, השובר מונח על השולחן
  const shelf = document.querySelector<HTMLElement>(".care-img img");
  if (shelf) gsap.fromTo(shelf, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".care", start: "top bottom", end: "top 15%", scrub: true } });
  stack(".prods li", 22);
  gsap.from(".gift-img", { y: 70, rotate: -5, autoAlpha: 0, duration: 1.5, ease: EASE, scrollTrigger: once(document.querySelector(".gift")!), clearProps: "transform,opacity,visibility" });

  // 19:00 קרן אחרונה עוברת על האזור הכהה
  ScrollTrigger.create({ trigger: ".book", start: "top 65%", once: true, onEnter: () => document.querySelector(".book")?.classList.add("lit") });
}

function inner() {
  all(".t-img img, .c-img img").forEach((img) => gsap.from(img, { scale: 1.1, duration: 2, ease: EASE }));
  all(".n-img img, .room-img img, .shelf-img img, .v-img img").forEach((img) => depth(img, 6));
  stack(".fit li, .mins li, .series li, .ways li, .certs li, .cost li, .rout li");
  gsap.utils.toArray<HTMLElement>(".fit-no, .room-text, .c-card").forEach((el) =>
    gsap.from(el, { y: 90, autoAlpha: 0, duration: 1.4, ease: EASE, scrollTrigger: once(el), clearProps: "transform,opacity,visibility" }));
}

export default function Motion() {
  const path = usePathname();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(OK, () => {
        const isHome = !!document.querySelector(".hero");

        // כל הכותרות הקבועות עולות שורה-שורה (ההירו בנפרד, עם השהיה)
        all("main h1, main h2").forEach((h) => {
          if (h.closest(".hero") || h.closest(LIVE)) return;
          const top = h.getBoundingClientRect().top < innerHeight * 0.9;
          rise(h, top ? 0.1 : 0, top);
        });

        // החתימה של נועה נכתבת מימין לשמאל
        all(".sign").forEach((s) => gsap.fromTo(s, { clipPath: "inset(-20% -10% -20% 110%)" }, { clipPath: "inset(-20% -10% -20% -10%)", duration: 1.8, ease: "power1.inOut", scrollTrigger: once(s, "top 88%") }));

        // תמונות שנחשפות בקרן (בנוסף לעומק שיש לחלק מהן)
        all(".line-img img, .words-img img, .zig-img img, .room-img img").forEach((img) => wipe(img, img.parentElement!));
        if (isHome) home(mm); else inner();

        // החותמת מסתובבת קצת לפי הגלילה, כמו חותמת שהונחה ביד
        all(".stamp").forEach((s) => gsap.fromTo(s, { rotate: -24 }, { rotate: 8, ease: "none", scrollTrigger: { trigger: s, start: "top bottom", end: "bottom top", scrub: true } }));

        all(".foot-logo").forEach((l) => gsap.from(l, { yPercent: 55, duration: 1.6, ease: EASE, scrollTrigger: once(l, "top 98%") }));

        requestAnimationFrame(() => ScrollTrigger.refresh());
        document.fonts?.ready.then(() => ScrollTrigger.refresh());
      });
    },
    { dependencies: [path], revertOnUpdate: true }
  );

  return null;
}
