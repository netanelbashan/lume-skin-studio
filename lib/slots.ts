// יומן להדגמה: שישה ימי עבודה קדימה, עם שעות תפוסות קבועות לפי התאריך.
export type Slot = { ymd: string; week: string; num: number; month: string; h: string };
export type Day = Omit<Slot, "h"> & { hours: { h: string; free: boolean }[] };

export function buildDays(count = 6): Day[] {
  const out: Day[] = [], d = new Date();
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    const w = d.getDay();
    if (w === 6) continue;
    const hours = (w === 5 ? ["09:00", "10:30", "12:00"] : ["09:00", "10:30", "12:00", "13:30", "15:00", "17:00"])
      .map((h, i) => ({ h, free: (d.getDate() * 5 + i * 7 + w) % 3 !== 0 }));
    const two = (n: number) => String(n).padStart(2, "0");
    out.push({
      ymd: `${d.getFullYear()}${two(d.getMonth() + 1)}${two(d.getDate())}`,
      week: d.toLocaleDateString("he-IL", { weekday: "long" }).replace("יום ", ""),
      num: d.getDate(), month: d.toLocaleDateString("he-IL", { month: "long" }), hours,
    });
  }
  return out;
}

/** השעה הפנויה הקרובה בכל אחד משלושת הימים הקרובים */
export const soonest = (days: Day[]): Slot[] =>
  days.flatMap(({ hours, ...day }, i) => {
    const free = hours.filter((x) => x.free);
    return free.length ? [{ ...day, h: free[i % free.length].h }] : [];
  }).slice(0, 3);

export const sameSlot = (a: Slot | null, b: Slot) => a?.ymd === b.ymd && a.h === b.h;
export const longDate = (s: Slot) => `${s.week}, ${s.num} ב${s.month}`;

/** קובץ יומן אמיתי שאפשר לפתוח בטלפון */
export function icsFor(s: Slot, name: string, minutes: number) {
  const [h, m] = s.h.split(":").map(Number), end = h * 60 + m + minutes, two = (n: number) => String(n).padStart(2, "0");
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//LUME demo//HE", "BEGIN:VEVENT", `UID:${s.ymd}${h}${m}@lume-demo`, `DTSTAMP:${s.ymd}T000000Z`,
    `DTSTART;TZID=Asia/Jerusalem:${s.ymd}T${two(h)}${two(m)}00`, `DTEND;TZID=Asia/Jerusalem:${s.ymd}T${two(Math.floor(end / 60))}${two(end % 60)}00`,
    `SUMMARY:${name} אצל נועה (הדגמה)`, "LOCATION:LUMÉ Skin Studio\\, כתובת לדוגמה\\, תל אביב", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
