import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Booking from "@/components/Booking";
import Dapple from "@/components/Dapple";
import Stamp from "@/components/Stamp";
import FaceLight from "@/components/FaceLight";
import Logo from "@/components/Logo";
import Quiz from "@/components/Quiz";
import Treatments from "@/components/Treatments";
import { FAQ, nis, PRODUCTS, VISIT } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const Hour = ({ children }: { children: string }) => <span className="hour">{children}</span>;

export default function Home() {
  return (
    <>
        <section id="top" data-hour="09:00" className="hero">
          <div className="hero-img">
            <Image src="/img/hero.webp" alt="אישה בשנות הארבעים בפרופיל, עיניים עצומות, אור בוקר חוצה את הלחי ואת קיר הטיח שמאחוריה" fill sizes="100vw" preload fetchPriority="high" />
            <i className="hero-ray" aria-hidden="true" />
            <Dapple />
          </div>
          <div className="hero-text">
            <h1><span>עור שנראה</span> <span>טוב באור יום</span></h1>
            <div className="hero-go">
              <p>טיפולי פנים שנועה ארבל מתאימה לעור שלך, בקליניקת בוטיק בתל אביב הישנה.</p>
              <div className="acts"><a className="btn" href="#book" data-cta="hero">לקביעת תור</a><a className="lnk" href="#quiz">לא בטוחה מה מתאים? שאלון של דקה</a></div>
            </div>
          </div>
          <p className="hero-hours"><span className="hour">09:00</span></p>
        </section>

        <section id="why" data-hour="10:00" className="why sec">
          <Hour>10:00</Hour>
          <h2>קודם מסתכלים על&nbsp;העור, ואז בוחרים&nbsp;טיפול</h2>
          <div className="why-img cut"><Image src="/img/room.webp" alt="חדר הטיפולים: מיטה עם פשתן בהיר, חלון גבוה מימין וכתם שמש על הקיר" fill sizes="(max-width: 900px) 100vw, 58vw" /></div>
          <ul className="why-facts">
            <li><b>30 דקות</b><span>שיחה ואבחון לפני הטיפול הראשון, באור טבעי ובאור צד.</span></li>
            <li><b>לקוחה אחת</b><span>בכל פעם. נועה מטפלת בעצמה, מההתחלה ועד הסוף.</span></li>
            <li><b>48 שעות</b><span>אחרי הטיפול מגיעה הודעה. נועה בודקת איך העור הגיב.</span></li>
          </ul>
        </section>

        <section id="treatments" data-hour="11:00" className="treatments sec">
          <div className="lh"><Hour>11:00</Hour><h2>חמישה טיפולים</h2><p>לוחצים על טיפול, ורואים מה קורה בו דקה אחרי דקה. כל המחירים לדוגמה.</p></div>
          <Treatments />
        </section>

        <FaceLight />

        <section id="quiz" data-hour="14:00" className="quiz-sec" aria-label="שאלון התאמת טיפול">
          <Hour>14:00</Hour>
          <Quiz />
        </section>

        <section id="visit" data-hour="15:00" className="visit sec">
          <div className="lh"><Hour>15:00</Hour><h2>הביקור הראשון, דקה אחרי דקה</h2></div>
          <ol className="line" data-layout-ok="הרקע הוא קו הציר שנמתח, לא קופסה">
            {VISIT.map((v, i) => (
              <li key={v.at}>
                <p className="line-n"><b>{v.at}</b><span>{v.unit ?? "דק׳"}</span></p>
                {i === 2 && <div className="line-img"><Image src="/img/hands.webp" alt="הידיים של נועה על פנים של לקוחה ששוכבת בעיניים עצומות" fill sizes="(max-width: 900px) 80vw, 40vw" /></div>}
                <h3>{v.name}</h3><p>{v.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="noa" data-hour="16:00" className="noa">
          <div className="noa-img"><Image src="/img/noa.webp" alt="נועה ארבל בחלוק פשתן ירוק, ליד החלון הגבוה בקליניקה" fill sizes="(max-width: 900px) 100vw, 52vw" /></div>
          <div className="noa-card cut">
            <Hour>16:00</Hour>
            <h2>אני נועה</h2>
            <p>פתחתי קליניקה עם חדר טיפולים אחד, כדי שיהיה לי זמן להסתכל.</p>
            <p>אני אגיד לך מה הייתי עושה, ומה הייתי עוזבת בשקט. אם העור שלך צריך רק קרם טוב ומסנן קרינה, תשמעי את זה ממני.</p>
            <span className="sign" aria-hidden="true">נועה</span>
            <Link className="lnk" href="/noa">הסיפור של נועה</Link>
          </div>
        </section>

        <section id="words" data-hour="17:00" className="words sec" aria-label="המלצות לדוגמה">
          <Hour>17:00</Hour>
          <figure className="words-big"><blockquote>יצאתי בלי איפור לפגישה, ולא חשבתי על זה פעמיים.</blockquote><figcaption><span className="tag">המלצה לדוגמה</span> לקוחה, אחרי שלושה טיפולי לחות וזוהר</figcaption></figure>
          <div className="words-img"><Image src="/img/texture.webp" alt="מגבת פשתן ורודה וענף מרווה על מדף אבן, אור שמש באלכסון" fill sizes="(max-width: 900px) 60vw, 26vw" /></div>
          <figure><blockquote>פעם ראשונה שמישהי הורידה לי מוצרים מהמדף במקום להוסיף.</blockquote><figcaption><span className="tag">המלצה לדוגמה</span> לקוחה, התאמה אישית</figcaption></figure>
        </section>

        <section id="home-care" data-hour="18:00" className="care">
          <div className="care-img"><Image src="/img/products.webp" alt="ארבעת מוצרי הטיפוח על מדף אבן, באור אחר הצהריים" fill sizes="100vw" /></div>
          <div className="care-text">
            <Hour>18:00</Hour>
            <h2>מה לוקחים הביתה</h2>
            <ul className="prods">{PRODUCTS.map((p) => <li key={p.name}><b>{p.name}</b><span>{p.use}</span><span>{nis(p.price)}</span></li>)}</ul>
            <p className="sm">מחירים לדוגמה. איסוף מהקליניקה. <Link href="/shop">לכל המוצרים והסדרות</Link></p>
          </div>
          <div className="gift">
            <div className="gift-img"><Stamp className="gift-stamp" /><Image src="/img/voucher.webp" alt="שובר מתנה של LUMÉ עם מעטפה ירוקה על מפת פשתן" fill sizes="(max-width: 900px) 90vw, 34vw" /><div className="gift-on" aria-hidden="true"><Logo label={false} /><span className="ttl">טיפול אחד, במתנה</span></div></div>
            <div><h3>שובר מתנה</h3><p>בוחרים סכום או טיפול, ונועה כותבת את ההקדשה ביד.</p><Link className="lnk" href="/shop">ליצירת שובר</Link></div>
          </div>
        </section>

        <section id="questions" data-hour="18:30" className="faq sec">
          <div className="faq-h"><Hour>18:30</Hour><h2>מה ששואלות לפני</h2><Link className="lnk" href="/contact">לכל השאלות</Link></div>
          <dl>{FAQ.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl>
        </section>

        <section id="book" data-hour="19:00" className="book dark" aria-label="קביעת תור">
          <Hour>19:00</Hour>
          <Booking />
        </section>
    </>
  );
}
