"use client";
import Image from "next/image";
import { useState } from "react";
import { nis, PRODUCTS } from "@/lib/site";
import { useDemo } from "./Demo";

const TEXT = ["מסיר איפור ומסנן קרינה, ולא משאיר תחושה מתוחה.", "שתי טיפות על עור לח. זה כל מה שצריך.", "קליל ביום, שכבה נוספת בלילה.", "הצעד שאסור לדלג עליו, גם כשמעונן."];
export default function Shelf() {
  const { say } = useDemo();
  const [bag, setBag] = useState<number[]>([]);
  const total = bag.reduce((n, i) => n + PRODUCTS[i].price, 0);
  return (
    <>
      <div className="shelf-img"><Image src="/img/products.webp" alt="ארבעה מוצרים על מדף אבן: ג׳ל ניקוי, סרום, קרם ומסנן קרינה" fill sizes="100vw" /></div>
      <ul className="shelf-list">
        {PRODUCTS.map((p, i) => {
          const on = bag.includes(i);
          return <li key={p.name}><h3>{p.name}</h3><p>{TEXT[i]}</p><p className="shelf-p"><span>{p.use}</span><span>{nis(p.price)}</span></p><button type="button" className="chip" aria-pressed={on} onClick={() => setBag((b) => (b.includes(i) ? b.filter((x) => x !== i) : [...b, i]))}>{on ? "ברשימה" : "לאסוף"}<span className="sr"> {p.name}</span></button></li>;
        })}
      </ul>
      <div className="shelf-sum">
        <p aria-live="polite">{bag.length ? <>{bag.length === 1 ? "מוצר אחד" : `${bag.length} מוצרים`}, <b>{nis(total)}</b></> : "בוחרים מוצרים, ואוספים מהקליניקה."} <span className="tag">מחירים לדוגמה</span></p>
        <button type="button" className="btn" disabled={!bag.length} onClick={() => say("אתר הדגמה. באתר אמיתי נועה הייתה מקבלת עכשיו את הרשימה ומכינה אותה לאיסוף")}>להזמין לאיסוף</button>
      </div>
    </>
  );
}
