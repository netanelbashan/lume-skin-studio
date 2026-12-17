import type { Metadata } from "next";
import Image from "next/image";
import AskForm from "@/components/AskForm";
import { NoaContact } from "@/components/Demo";
import NextSlots from "@/components/NextSlots";
import { FAQ, MORE_FAQ } from "@/lib/site";

export const metadata: Metadata = { title: "שאלות וקשר", alternates: { canonical: "/contact" }, description: "איך להתכונן לטיפול, מה כלול במחיר, ביטולים, שוברים והגעה. והדרך הכי מהירה לדבר עם נועה." };

export default function ContactPage() {
  return (
    <>
      <section className="c-top" data-hour="18:30">
        <div className="c-img"><Image src="/img/room.webp" alt="" fill sizes="100vw" preload /></div>
        <div className="c-card cut"><h1>הכי מהר בוואטסאפ</h1><p>אני עונה בין לקוחות, בדרך כלל באותו יום.</p><div className="acts"><NoaContact kind="wa" className="btn">וואטסאפ לנועה</NoaContact><NoaContact kind="tel" className="lnk">להתקשר</NoaContact></div>
          <dl><div><dt>איפה</dt><dd>כתובת לדוגמה, קומה ראשונה, תל אביב הישנה</dd></div><div><dt>מתי</dt><dd>א׳-ה׳ 09:00-19:00, ו׳ 09:00-13:00</dd></div></dl></div>
      </section>
      <section className="all-q sec" aria-labelledby="q-h"><h2 id="q-h">מה ששואלות אותי</h2><dl>{[...FAQ, ...MORE_FAQ].map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl></section>
      <section className="ask sec" aria-labelledby="ask-h"><h2 id="ask-h">השאלה שלך לא כאן?</h2><AskForm /></section>
      <NextSlots title="מתי נוח לך?" />
    </>
  );
}
