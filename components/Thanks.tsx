"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { PREPARE, treatment } from "@/lib/site";
import { icsFor, longDate } from "@/lib/slots";
import { NoaContact, useDemo } from "./Demo";

export default function Thanks() {
  const { booked } = useDemo();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => title.current?.focus({ preventScroll: true }), []);
  const t = booked && treatment(booked.treatment);

  const save = () => {
    if (!booked || !t) return;
    const url = URL.createObjectURL(new Blob([icsFor(booked.slot, t.name, t.minutes)], { type: "text/calendar;charset=utf-8" }));
    Object.assign(document.createElement("a"), { href: url, download: "lume.ics" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  if (!booked || !t)
    return <><h1 ref={title} tabIndex={-1} className="book-h">עוד לא קבענו</h1><p>כאן יופיעו פרטי התור אחרי שבוחרים שעה.</p><p><Link className="btn on-dark" href="/booking">לקביעת תור</Link></p></>;
  return (
    <>
      <h1 ref={title} tabIndex={-1} className="book-h">נתראה ביום {booked.slot.week} ב-{booked.slot.h}</h1>
      <div className="book-two">
        <div className="ticket cut">
          <h2 className="ticket-h">{booked.name}, התור שלך</h2>
          <dl><div><dt>טיפול</dt><dd>{t.name}</dd></div><div><dt>מתי</dt><dd>{longDate(booked.slot)}, {booked.slot.h}</dd></div><div><dt>משך</dt><dd>{t.minutes} דקות</dd></div><div><dt>איפה</dt><dd>כתובת לדוגמה, תל אביב הישנה</dd></div></dl>
          <button type="button" className="btn wide" onClick={save}>להוסיף ליומן</button>
          <p className="sm mut">זו הדגמה: לא נקבע תור אמיתי, והפרטים נמחקים כשסוגרים את העמוד. <NoaContact kind="wa" className="inl">לשנות או לבטל בוואטסאפ</NoaContact></p>
        </div>
        <div className="prep-w"><h2>לפני שמגיעים</h2><ol className="prep">{PREPARE.map((p, i) => <li key={p}><b>{i + 1}</b>{p}</li>)}</ol></div>
      </div>
    </>
  );
}
