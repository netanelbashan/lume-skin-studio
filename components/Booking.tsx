"use client";
// מערכת תורים להדגמה. שום דבר לא נשמר ולא נשלח.
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { bySlug, nis, treatment, TREATMENTS } from "@/lib/site";
import { buildDays, longDate, sameSlot, soonest, type Day, type Slot } from "@/lib/slots";
import { NoaContact, useDemo } from "./Demo";

export default function Booking({ page = false }: { page?: boolean }) {
  const { picked, pick, slot, setSlot, setBooked } = useDemo();
  const router = useRouter();
  const [days, setDays] = useState<Day[]>([]);
  const [all, setAll] = useState(page);
  const [open, setOpen] = useState(0);
  const [err, setErr] = useState<{ name?: string; phone?: string }>({});
  const formTitle = useRef<HTMLHeadingElement>(null);
  const name = useRef<HTMLInputElement>(null);
  const phone = useRef<HTMLInputElement>(null);
  const t = treatment(picked);
  const soon = soonest(days);
  const Title = page ? "h1" : "h2", Sub = page ? "h2" : "h3";

  // /booking?t=even-tone פותח עם הטיפול הזה
  useEffect(() => {
    const list = buildDays();
    setDays(list);
    if (slot) setOpen(Math.max(0, list.findIndex((d) => d.ymd === slot.ymd)));
    const asked = page && bySlug(new URLSearchParams(location.search).get("t") ?? "");
    if (asked) pick(asked.id);
    // רק בכניסה לעמוד
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choose = (s: Slot) => {
    setSlot(s);
    // בטלפון הטופס מתחת לשעות. במחשב הוא כבר לידן, ולא מזיזים את הדף
    if (matchMedia("(max-width: 900px)").matches)
      requestAnimationFrame(() => formTitle.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!slot) return;
    const n = name.current!.value.trim(), digits = phone.current!.value.replace(/\D/g, "").replace(/^972/, "0"), miss = 10 - digits.length;
    const next = {
      name: n ? undefined : "איך קוראים לך?",
      phone: !digits ? "לאן לשלוח את האישור?" : miss > 0 ? `${miss === 1 ? "חסרה ספרה" : `חסרות ${miss} ספרות`}. נייד הוא 10 ספרות` : miss < 0 || !digits.startsWith("05") ? "נייד מתחיל ב-05, ויש בו 10 ספרות" : undefined,
    };
    setErr(next);
    if (next.name) return name.current!.focus();
    if (next.phone) return phone.current!.focus();
    setBooked({ slot, treatment: picked, name: n });
    setSlot(null);
    router.push("/thanks");
  };

  const day = days[open];
  return (
    <>
      <Title className="book-h">מתי נוח לך?</Title>
      <div className="book-two">
        <div className="book-pick">
          <fieldset><legend>הטיפול</legend>
            <div className="chips">{TREATMENTS.map((x) => <button type="button" key={x.id} className="chip" aria-pressed={x.id === picked} onClick={() => pick(x.id)}>{x.name}</button>)}</div>
          </fieldset>
          <fieldset><legend>{all ? "כל השעות הפנויות" : "התורים הקרובים"}</legend>
            {!all ? (
              <div className="soon">
                {soon.length ? soon.map((s) => <button type="button" key={s.ymd} className="slot" aria-pressed={sameSlot(slot, s)} onClick={() => choose(s)}><span>{longDate(s)}</span><b>{s.h}</b></button>) : [0, 1, 2].map((i) => <span className="slot wait" key={i} aria-hidden="true"><span>&nbsp;</span><b>00:00</b></span>)}
              </div>
            ) : (
              <>
                <div className="days">{days.length ? days.map((d, i) => <button type="button" key={d.ymd} aria-pressed={i === open} onClick={() => setOpen(i)} aria-label={`${d.week}, ${d.num} ב${d.month}`}>{d.week}<b>{d.num}</b></button>) : [0, 1, 2, 3, 4, 5].map((i) => <span className="day-wait" key={i} />)}</div>
                <div className="chips hours">{day?.hours.map(({ h, free }) => { const s = { ymd: day.ymd, week: day.week, num: day.num, month: day.month, h }; return <button type="button" key={h} className="chip num" disabled={!free} aria-pressed={sameSlot(slot, s)} onClick={() => choose(s)}>{h}{!free && <span className="sr"> תפוס</span>}</button>; })}</div>
              </>
            )}
            <button type="button" className="lnk" onClick={() => setAll(!all)}>{all ? "לתורים הקרובים" : "לכל השעות"}</button>
          </fieldset>
        </div>
        <form className="ticket cut" onSubmit={submit} noValidate aria-labelledby="ticket-h">
          <Sub id="ticket-h" className="ticket-h" ref={formTitle}>{slot ? "למי לשמור את התור?" : "התור שלך"}</Sub>
          <dl aria-live="polite">
            <div><dt>טיפול</dt><dd>{t.name}</dd></div>
            <div><dt>משך</dt><dd>{t.minutes} דקות</dd></div>
            <div><dt>מתי</dt><dd>{slot ? `${longDate(slot)}, ${slot.h}` : "בוחרים שעה"}</dd></div>
            <div><dt>מחיר לדוגמה</dt><dd>החל מ-{nis(t.from)}</dd></div>
          </dl>
          {slot ? (
            <>
              <div className="fld" data-bad={err.name ? "" : undefined}><label htmlFor="bk-name">שם</label><input id="bk-name" ref={name} name="name" autoComplete="name" aria-invalid={!!err.name} aria-describedby="bk-name-e" /><p className="er" id="bk-name-e">{err.name}</p></div>
              <div className="fld" data-bad={err.phone ? "" : undefined}><label htmlFor="bk-phone">נייד</label><input id="bk-phone" ref={phone} name="tel" type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="050-0000000" aria-invalid={!!err.phone} aria-describedby="bk-phone-e" /><p className="er" id="bk-phone-e">{err.phone}</p></div>
              <button className="btn wide">לקבוע ל{slot.week} ב-{slot.h}</button>
              <p className="sm mut">הדגמה בלבד. הפרטים לא נשמרים ולא נשלחים.</p>
            </>
          ) : (
            <p className="sm mut">ביטול בלי עלות עד 24 שעות לפני. <NoaContact kind="wa" className="inl">מעדיפה וואטסאפ?</NoaContact></p>
          )}
        </form>
      </div>
    </>
  );
}
