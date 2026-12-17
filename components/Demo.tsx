"use client";
// מצב משותף: איזה טיפול נבחר (שורות, שאלון ותור), והודעה קטנה לפעולות שלא קיימות באתר הדגמה.
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { BASHAN_TEXT, BASHAN_WHATSAPP, type TreatmentId } from "@/lib/site";
import type { Slot } from "@/lib/slots";

type Booked = { slot: Slot; treatment: TreatmentId; name: string };
type Ctx = {
  picked: TreatmentId; pick: (id: TreatmentId) => void;
  slot: Slot | null; setSlot: (s: Slot | null) => void;
  booked: Booked | null; setBooked: (b: Booked | null) => void;
  say: (text: string) => void;
};
const DemoCtx = createContext<Ctx | null>(null);
export const useDemo = () => {
  const c = useContext(DemoCtx);
  if (!c) throw new Error("useDemo outside DemoProvider");
  return c;
};

export function DemoProvider({ children }: { children: ReactNode }) {
  const [picked, pick] = useState<TreatmentId>("custom");
  const [slot, setSlot] = useState<Slot | null>(null);
  const [booked, setBooked] = useState<Booked | null>(null);
  const [msg, setMsg] = useState("");
  const [on, setOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const say = useCallback((text: string) => {
    setMsg(text);
    setOn(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOn(false), 4200);
  }, []);
  return (
    <DemoCtx.Provider value={{ picked, pick, slot, setSlot, booked, setBooked, say }}>
      {children}
      <div className={`toast${on ? " on" : ""}`} role="status">{msg}</div>
    </DemoCtx.Provider>
  );
}

/** וואטסאפ וחיוג לנועה. אין מספר אמיתי, ולכן אומרים מה היה קורה. */
export function NoaContact({ kind, className, children }: { kind: "wa" | "tel"; className?: string; children: ReactNode }) {
  const { say } = useDemo();
  return (
    <button type="button" className={className} onClick={() => say(kind === "wa" ? "אתר הדגמה. באתר אמיתי נפתח כאן וואטסאפ לנועה, עם הודעה מוכנה" : "אתר הדגמה. באתר אמיתי מתחיל כאן חיוג לקליניקה")}>
      {children}
    </button>
  );
}

export function BashanLink({ className, children }: { className?: string; children: ReactNode }) {
  const { say } = useDemo();
  if (BASHAN_WHATSAPP)
    return (
      <a className={className} href={`https://wa.me/${BASHAN_WHATSAPP}?text=${encodeURIComponent(BASHAN_TEXT)}`} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  return (
    <button type="button" className={className} onClick={() => say("כאן ייפתח וואטסאפ ל-Bashan Digital")}>
      {children}
    </button>
  );
}
