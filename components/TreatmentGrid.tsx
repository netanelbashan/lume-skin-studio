"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CONCERNS, nis, TREATMENTS } from "@/lib/site";

export default function TreatmentGrid() {
  const [on, setOn] = useState(0);
  const list = TREATMENTS.filter((t) => CONCERNS[on].ids.includes(t.id));
  return (
    <>
      <div className="pick-head">
        <h1>מה מפריע לעור שלך?</h1>
        <p>בוחרים את מה שמציק, ורואים מה מתאים.</p>
        <div className="chips" role="group" aria-label="סינון לפי מה שמפריע">{CONCERNS.map((c, i) => <button type="button" key={c.label} className="chip" aria-pressed={i === on} onClick={() => setOn(i)}>{c.label}</button>)}</div>
        <p className="sr" role="status">{list.length === 1 ? "טיפול אחד" : `${list.length} טיפולים`}</p>
      </div>
      <ul className={`zig n${list.length}`}>
        {list.map((t) => (
          <li key={t.id}>
            <Link href={`/treatments/${t.slug}`}>
              <span className="zig-img"><Image src={t.img} alt="" fill sizes="(max-width: 900px) 100vw, 60vw" style={{ objectPosition: t.pos }} /></span>
              <h2>{t.name}</h2>
              <p>{t.line}</p>
              <p className="zig-meta"><span>{t.minutes} דק׳</span><span>החל מ-{nis(t.from)}</span><span className="zig-go">לטיפול</span></p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
