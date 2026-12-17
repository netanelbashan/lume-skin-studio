"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { nis, TREATMENTS } from "@/lib/site";

export default function Treatments() {
  const [on, setOn] = useState(0);
  const [was, setWas] = useState(0);
  const show = (i: number) => {
    if (i === on) return;
    setWas(on);
    setOn(i);
  };
  return (
    <div className="treats">
      <ul>
        {TREATMENTS.map((t, i) => (
          <li key={t.id}>
            <Link href={`/treatments/${t.slug}`} className={i === on ? "on" : ""} onPointerEnter={(e) => e.pointerType === "mouse" && show(i)} onFocus={() => show(i)}>
              <span className="treat-img"><Image src={t.img} alt="" fill sizes="(max-width: 900px) 30vw, 1px" style={{ objectPosition: t.pos }} /></span>
              <span className="ttl treat-name">{t.name}</span>
              <span className="treat-line">{t.line}</span>
              <span className="treat-meta"><span>{t.minutes} דק׳</span><span>החל מ-{nis(t.from)}</span></span>
              <span className="treat-go">לטיפול</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="treat-show cut" aria-hidden="true">
        {TREATMENTS.map((t, i) => (
          <Image key={t.id} src={t.img} alt="" fill sizes="(max-width: 900px) 1px, 34vw" style={{ objectPosition: t.pos }} className={i === on ? "on" : i === was ? "was" : ""} />
        ))}
      </div>
    </div>
  );
}
