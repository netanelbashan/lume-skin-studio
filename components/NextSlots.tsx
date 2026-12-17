"use client";
// סיום של עמוד פנימי: שלושה תורים קרובים. לחיצה פותחת את קביעת התור עם השעה כבר בפנים.
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { treatment, type TreatmentId } from "@/lib/site";
import { buildDays, longDate, soonest, type Slot } from "@/lib/slots";
import { NoaContact, useDemo } from "./Demo";

export default function NextSlots({ title, id }: { title: string; id?: TreatmentId }) {
  const { pick, setSlot } = useDemo();
  const router = useRouter();
  const [soon, setSoon] = useState<Slot[]>([]);
  useEffect(() => setSoon(soonest(buildDays())), []);
  const href = id ? `/booking?t=${treatment(id).slug}` : "/booking";
  return (
    <section className="next dark" data-hour="19:00" aria-labelledby="next-h">
      <span className="hour">19:00</span>
      <h2 id="next-h">{title}</h2>
      <div className="soon">
        {soon.length ? soon.map((s) => <button type="button" key={s.ymd} className="slot" onClick={() => { if (id) pick(id); setSlot(s); router.push(href); }}><span>{longDate(s)}</span><b>{s.h}</b></button>) : [0, 1, 2].map((i) => <span className="slot wait" key={i} aria-hidden="true"><span>&nbsp;</span><b>00:00</b></span>)}
      </div>
      <div className="acts"><Link className="btn on-dark" href={href}>לכל השעות</Link><NoaContact kind="wa" className="lnk">או וואטסאפ לנועה</NoaContact></div>
    </section>
  );
}
