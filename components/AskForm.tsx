"use client";
import Link from "next/link";
import { useRef, useState, type FormEvent, type ReactNode } from "react";

export default function AskForm() {
  const [err, setErr] = useState<Record<string, string>>({});
  const [sent, setSent] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const d = new FormData(form.current!), v = (k: string) => String(d.get(k) ?? "").trim(), digits = v("tel").replace(/\D/g, "").replace(/^972/, "0");
    const next: Record<string, string> = {};
    if (!v("name")) next.name = "איך קוראים לך?";
    if (digits.length !== 10) next.tel = digits ? "נייד הוא 10 ספרות" : "לאן לחזור אלייך?";
    if (!v("ask")) next.ask = "מה רצית לשאול?";
    setErr(next);
    const first = Object.keys(next)[0];
    if (first) return form.current!.querySelector<HTMLElement>(`[name=${first}]`)!.focus();
    setSent(v("name"));
  };
  if (sent) return <p className="ask-ok" role="status" tabIndex={-1} ref={(el) => el?.focus()}>{sent}, זו הדגמה, ולכן ההודעה לא נשלחה. באתר אמיתי הייתי חוזרת אלייך באותו יום.</p>;
  const row = (name: string, label: string, el: ReactNode) => <div className="fld" data-bad={err[name] ? "" : undefined}><label htmlFor={`a-${name}`}>{label}</label>{el}<p className="er" id={`a-${name}-e`}>{err[name]}</p></div>;
  const p = (name: string) => ({ id: `a-${name}`, name, "aria-invalid": !!err[name], "aria-describedby": `a-${name}-e` });
  return (
    <form ref={form} onSubmit={submit} noValidate>
      {row("name", "שם", <input {...p("name")} autoComplete="name" />)}
      {row("tel", "נייד", <input {...p("tel")} type="tel" inputMode="tel" dir="ltr" autoComplete="tel" placeholder="050-0000000" />)}
      {row("ask", "השאלה", <input {...p("ask")} autoComplete="off" />)}
      <button className="btn">לשלוח לנועה</button>
      <p className="sm mut">הדגמה בלבד. ההודעה לא נשלחת ולא נשמרת. <Link href="/privacy">מדיניות פרטיות</Link></p>
    </form>
  );
}
