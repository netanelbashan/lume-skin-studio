import type { Metadata } from "next";
import NextSlots from "@/components/NextSlots";
import SeriesTickets from "@/components/SeriesTickets";
import Shelf from "@/components/Shelf";
import Voucher from "@/components/Voucher";

export const metadata: Metadata = { title: "שוברי מתנה, מוצרים וסדרות", alternates: { canonical: "/shop" }, description: "שובר מתנה לטיפול פנים עם הקדשה אישית, ארבעה מוצרים לשגרה בבית, וסדרות טיפולים אצל נועה ארבל בתל אביב הישנה." };

export default function ShopPage() {
  return (
    <>
      <section className="v-sec" data-hour="18:00"><Voucher /></section>
      <section className="shelf" aria-labelledby="shelf-h"><div className="shelf-h"><span className="hour">18:00</span><h2 id="shelf-h">ארבעה מוצרים, שגרה אחת</h2></div><Shelf /></section>
      <section className="rout" aria-label="השגרה">
        <div className="rout-day"><h2>בוקר</h2><ol><li>ניקוי</li><li>קרם</li><li>מסנן קרינה</li></ol></div>
        <div className="rout-night"><h2>ערב</h2><ol><li>ניקוי</li><li>סרום</li><li>קרם</li></ol></div>
      </section>
      <SeriesTickets title="סדרות טיפולים" />
      <NextSlots title="מתי נוח לך?" />
    </>
  );
}
