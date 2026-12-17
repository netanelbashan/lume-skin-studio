import Link from "next/link";

export const metadata = { title: "העמוד לא נמצא" };
export default function NotFound() {
  return (
    <section className="lost"><h1>כאן כבר החשיך</h1><p>העמוד הזה לא קיים, או שעבר למקום אחר.</p><Link className="btn" href="/">חזרה לדף הבית</Link></section>
  );
}
