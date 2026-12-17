"use client";
import Image from "next/image";
import { useState } from "react";
import { TREATMENTS } from "@/lib/site";
import { useDemo } from "./Demo";
import Logo from "./Logo";

const SUMS = [300, 500, 800];
export default function Voucher() {
  const { say } = useDemo();
  const [kind, setKind] = useState<"sum" | "treat">("treat");
  const [sum, setSum] = useState(500);
  const [t, setT] = useState("glow");
  const [to, setTo] = useState("");
  const [note, setNote] = useState("");
  const what = kind === "sum" ? `${sum} ₪ במתנה` : TREATMENTS.find((x) => x.id === t)!.name;
  return (
    <div className="v">
      <div className="v-img">
        <Image src="/img/voucher.webp" alt="" fill sizes="(max-width: 900px) 100vw, 58vw" preload />
        <div className="v-on" role="img" aria-label={`תצוגה של השובר: ${to ? `ל${to}, ` : ""}${what}. ${note}`}>
          <Logo label={false} />
          <div aria-hidden="true">{to && <span className="v-to">ל{to}</span>}<span className="ttl">{what}</span>{note && <span className="v-note">{note}</span>}</div>
        </div>
      </div>
      <form className="v-form" onSubmit={(e) => { e.preventDefault(); say("אתר הדגמה. באתר אמיתי עוברים מכאן לתשלום, והשובר נשלח במייל"); }}>
        <h1>שובר מתנה</h1>
        <p>התצוגה מתעדכנת בזמן שבוחרים. השובר נשלח במייל, או מחכה מודפס בקליניקה.</p>
        <div className="chips" role="group" aria-label="סוג השובר"><button type="button" className="chip" aria-pressed={kind === "treat"} onClick={() => setKind("treat")}>לפי טיפול</button><button type="button" className="chip" aria-pressed={kind === "sum"} onClick={() => setKind("sum")}>לפי סכום</button></div>
        <div className="chips sub" role="group" aria-label={kind === "sum" ? "סכום" : "טיפול"}>
          {kind === "sum" ? SUMS.map((s) => <button type="button" key={s} className="chip num" aria-pressed={s === sum} onClick={() => setSum(s)}>{s} ₪</button>) : TREATMENTS.map((x) => <button type="button" key={x.id} className="chip" aria-pressed={x.id === t} onClick={() => setT(x.id)}>{x.name}</button>)}
        </div>
        <div className="fld"><label htmlFor="v-to">למי השובר?</label><input id="v-to" value={to} maxLength={18} autoComplete="off" onChange={(e) => setTo(e.target.value)} /></div>
        <div className="fld"><label htmlFor="v-note">הקדשה קצרה (לא חובה)</label><input id="v-note" value={note} maxLength={44} autoComplete="off" onChange={(e) => setNote(e.target.value)} /></div>
        <button className="btn">להזמין את השובר</button>
      </form>
    </div>
  );
}
