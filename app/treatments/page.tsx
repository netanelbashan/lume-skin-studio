import type { Metadata } from "next";
import Link from "next/link";
import NextSlots from "@/components/NextSlots";
import SeriesTickets from "@/components/SeriesTickets";
import TreatmentGrid from "@/components/TreatmentGrid";

export const metadata: Metadata = {
  title: "טיפולי פנים", alternates: { canonical: "/treatments" },
  description: "חמישה טיפולי פנים אצל נועה ארבל בתל אביב הישנה: התאמה אישית, אנטי אייג׳ינג, עור הנוטה לאקנה, גוון אחיד ולחות. כמה זמן, כמה עולה ולמי מתאים.",
};

export default function TreatmentsPage() {
  return (
    <>
      <section className="pick sec" data-hour="11:00"><span className="hour">11:00</span><TreatmentGrid /></section>
      <SeriesTickets title="כשטיפול אחד לא מספיק" />
      <section className="unsure sec" data-hour="14:00"><h2>עדיין מתלבטת?</h2><div><p>חמש שאלות, בערך דקה, ובסוף המלצה לטיפול אחד.</p><Link className="btn" href="/quiz">לשאלון ההתאמה</Link></div></section>
      <NextSlots title="מתי נוח לך?" />
    </>
  );
}
