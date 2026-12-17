import type { Metadata } from "next";
import Image from "next/image";
import NextSlots from "@/components/NextSlots";

export const metadata: Metadata = { title: "נועה ארבל", alternates: { canonical: "/noa" }, description: "נועה ארבל, קוסמטיקאית ובעלת קליניקת בוטיק בתל אביב הישנה. חדר אחד, לקוחה אחת בכל פעם, ואבחון לפני כל טיפול." };

export default function NoaPage() {
  return (
    <>
      <section className="n-top" data-hour="16:00">
        <div className="n-img"><Image src="/img/noa.webp" alt="נועה ארבל בחלוק פשתן ירוק, ליד החלון הגבוה בקליניקה" fill sizes="(max-width: 900px) 100vw, 46vw" preload /></div>
        <h1><span>אני</span> <span>נועה</span></h1>
        <p>אני מטפלת בלקוחה אחת בכל פעם, בחדר אחד עם חלון גדול.</p>
      </section>
      <section className="letter sec" aria-labelledby="letter-h">
        <h2 id="letter-h">למה חדר אחד</h2>
        <div>
          <p>התחלתי לעבוד במקום גדול ויפה, עם שישה חדרים ולקוחה חדשה כל חצי שעה. הייתי טובה במה שעשיתי, ולא הספקתי להסתכל.</p>
          <p>יום אחד לקוחה שאלה אותי למה אני מורחת לה את אותו קרם כמו לאחותה. לא הייתה לי תשובה טובה. כמה חודשים אחר כך מצאתי את החדר הזה, עם חלון שהאור נכנס ממנו באלכסון, והבנתי שכאן אני יכולה לעבוד לאט.</p>
          <p>מאז זה פשוט. את נכנסת, אנחנו מדברות, אני מסתכלת על העור באור, ואומרת לך מה הייתי עושה. לפעמים זו סדרה של שישה טיפולים, ולפעמים זה להפסיק שלושה מוצרים ולישון יותר.</p>
          <span className="sign" aria-hidden="true">נועה</span>
          <p className="sm mut">סיפור לדוגמה. נועה היא דמות שנכתבה לאתר ההדגמה.</p>
        </div>
      </section>
      <section className="ways sec" aria-label="איך אני עובדת">
        <div><h2>פחות מוצרים</h2><p>שגרה של שלושה צעדים שעושים באמת שווה יותר מעשרה שעומדים על המדף.</p></div>
        <div><h2>מראה טבעי</h2><p>אם שואלים אותך מה עשית, הלכנו רחוק מדי.</p></div>
        <div><h2>זמן להסתכל</h2><p>אבחון לפני כל טיפול, גם בפעם העשירית. העור משתנה.</p></div>
      </section>
      <section className="room" aria-labelledby="room-h">
        <div className="room-img"><Image src="/img/room.webp" alt="חדר הטיפולים: מיטה עם פשתן, חלון גבוה וכתם שמש על הקיר" fill sizes="100vw" /></div>
        <div className="room-text cut"><h2 id="room-h">החדר</h2><p>קומה ראשונה בבניין ישן בתל אביב. רצפה מצוירת, וילון פשתן ומיטה אחת.</p></div>
      </section>
      <section className="certs sec" aria-labelledby="certs-h"><h2 id="certs-h">הסמכות</h2><ul><li>מקום לתעודה</li><li>מקום לתעודה</li><li>מקום לחברות באיגוד</li></ul><p className="sm">באתר אמיתי יופיעו כאן התעודות של בעלת העסק. באתר הדגמה לא ממציאים אותן.</p></section>
      <NextSlots title="נכיר?" />
    </>
  );
}
