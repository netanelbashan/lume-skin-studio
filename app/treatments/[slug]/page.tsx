import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import NextSlots from "@/components/NextSlots";
import { bySlug, nis, TREATMENTS } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
/** כתובת של טיפול שלא קיים מחזירה 404 אמיתי */
export const dynamicParams = false;
export const generateStaticParams = () => TREATMENTS.map((t) => ({ slug: t.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const t = bySlug((await params).slug);
  return t ? { title: t.title, description: `${t.lead} ${t.minutes} דקות, החל מ-${t.from} ₪.`, alternates: { canonical: `/treatments/${t.slug}` } } : {};
}

export default async function TreatmentPage({ params }: Props) {
  const t = bySlug((await params).slug);
  if (!t) notFound();
  const next = TREATMENTS[(TREATMENTS.indexOf(t) + 1) % TREATMENTS.length];
  return (
    <>
      <section className="t-top" data-hour="11:00">
        <div className="t-text">
          <p className="crumb"><Link href="/treatments">טיפולים</Link></p>
          <h1>{t.name}</h1>
          <p className="t-lead">{t.lead}</p>
          <dl className="t-meta"><div><dt>משך</dt><dd>{t.minutes} דקות</dd></div><div><dt>מחיר לדוגמה</dt><dd>החל מ-{nis(t.from)}</dd></div><div><dt>כמה פעמים</dt><dd>{t.series}</dd></div></dl>
          <Link className="btn" href={`/booking?t=${t.slug}`} data-cta="treatment">לקביעת הטיפול</Link>
        </div>
        <div className="t-img cut"><Image src={t.img} alt={t.alt} fill sizes="(max-width: 900px) 100vw, 52vw" preload style={{ objectPosition: t.pos }} /></div>
      </section>

      <section className="fit sec" aria-label="למי מתאים">
        <div className="fit-yes"><h2>מתאים לך אם</h2><ul>{t.yes.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div className="fit-no cut"><h2>עדיף לחכות אם</h2><ul>{t.no.map((x) => <li key={x}>{x}</li>)}</ul><p className="sm">לא בטוחה? כותבים לי, ואני עונה לפני שקובעים.</p></div>
      </section>

      <section className="mins sec" data-hour="15:00" aria-labelledby="mins-h">
        <div className="mins-h"><span className="hour">15:00</span><h2 id="mins-h">{t.minutes} הדקות</h2></div>
        <ol>{t.steps.map(([at, text, more]) => <li key={at}><b>{at}</b><div><h3>{text}</h3>{more && <p>{more}</p>}</div></li>)}</ol>
      </section>

      <section className="cost sec" aria-labelledby="cost-h">
        <h2 id="cost-h"><small>החל מ-</small>{nis(t.from)}</h2>
        <ul><li><b>מה כלול</b>אבחון, הטיפול, שגרה כתובה והודעה ממני אחרי 48 שעות.</li><li><b>מה משנה את המחיר</b>{t.extra}</li><li><b>בסדרה</b>{t.seriesPrice}. <span className="tag">לדוגמה</span></li></ul>
      </section>

      <section className="faq sec" data-hour="18:30"><div className="faq-h"><span className="hour">18:30</span><h2>לפני שקובעים</h2><Link className="lnk" href="/contact">לכל השאלות</Link></div><dl>{t.faq.map((f) => <div key={f.q}><dt>{f.q}</dt><dd>{f.a}</dd></div>)}</dl></section>

      <Link className="t-next" href={`/treatments/${next.slug}`}><span>הטיפול הבא</span><b className="ttl">{next.name}</b></Link>
      <NextSlots title="מתי נוח לך?" id={t.id} />
    </>
  );
}
