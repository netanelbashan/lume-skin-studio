import type { Metadata } from "next";
import Booking from "@/components/Booking";

export const metadata: Metadata = { title: "קביעת תור", alternates: { canonical: "/booking" }, description: "בוחרים טיפול, יום ושעה, ומשאירים שם ונייד. פחות מדקה. מערכת הדגמה." };
export default function BookingPage() {
  return <section className="book dark book-page" data-hour="19:00"><Booking page /></section>;
}
