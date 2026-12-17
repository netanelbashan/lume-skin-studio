"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nis, QUIZ, treatment, type TreatmentId } from "@/lib/site";
import { useDemo } from "./Demo";

function result(answers: number[]) {
  const score: Record<TreatmentId, number> = { custom: 0, age: 0, acne: 0, tone: 0, glow: 0 };
  answers.forEach((a, i) => Object.entries(QUIZ[i].options[a].add).forEach(([k, v]) => (score[k as TreatmentId] += v)));
  const order = (Object.keys(score) as TreatmentId[]).sort((a, b) => score[b] - score[a]);
  return { first: treatment(order[0]), second: treatment(order[1]), why: `${QUIZ[0].options[answers[0]].why}, ו${QUIZ[1].options[answers[1]].why}` };
}

export default function Quiz({ page = false }: { page?: boolean }) {
  const { pick } = useDemo();
  const [answers, setAnswers] = useState<number[]>([]);
  const moved = useRef(false);
  const title = useRef<HTMLHeadingElement>(null);
  const step = answers.length, total = QUIZ.length, done = step === total;

  useEffect(() => { if (moved.current) title.current?.focus({ preventScroll: true }); }, [step]);
  const go = (next: number[]) => { moved.current = true; setAnswers(next); };
  const Title = page ? "h1" : "h2";
  const r = done ? result(answers) : null;

  return (
    <div className="quiz" style={{ "--q": step / total } as React.CSSProperties}>
      <i className="quiz-ray" aria-hidden="true" />
      <p className="quiz-n" aria-hidden="true">{r ? r.first.minutes : step + 1}</p>
      <div className="quiz-body" key={step}>
        {r ? (
          <>
            <p className="sm">מה שנועה הייתה מציעה</p>
            <Title ref={title} tabIndex={-1}>{r.first.name}</Title>
            <p className="quiz-why">ענית ש{r.why}. {r.first.id === "custom" ? "במצב כזה עדיף להתחיל באבחון, ולבחור את הטיפול בחדר." : `לכן הייתי מתחילה כאן: ${r.first.line}.`}</p>
            <p className="quiz-meta">{r.first.minutes} דקות, החל מ-{nis(r.first.from)}. אפשר גם <Link href={`/treatments/${r.second.slug}`}>{r.second.name}</Link></p>
            <div className="acts">
              <Link className="btn" href={page ? "/booking" : "#book"} data-cta="quiz" onClick={() => pick(r.first.id)}>לקבוע את הטיפול הזה</Link>
              <Link className="lnk" href={`/treatments/${r.first.slug}`}>מה קורה בטיפול</Link>
            </div>
            <p className="sm mut quiz-note">ההמלצה ראשונית. האבחון בקליניקה קובע, והשאלון לא מחליף ייעוץ רפואי. <button type="button" className="inl" onClick={() => go([])}>לענות מחדש</button></p>
          </>
        ) : (
          <>
            <p className="sm">שאלה {step + 1} מתוך {total}{step === 0 && ", בערך דקה"}</p>
            <Title ref={title} tabIndex={-1}>{QUIZ[step].q}</Title>
            <div className="opts">
              {QUIZ[step].options.map((o, i) => <button type="button" className="opt" key={o.label} onClick={() => go([...answers, i])}>{o.label}</button>)}
            </div>
            {step > 0 && <button type="button" className="lnk" onClick={() => go(answers.slice(0, -1))}>לשאלה הקודמת</button>}
          </>
        )}
      </div>
    </div>
  );
}
