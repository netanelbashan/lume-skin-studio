import type { Metadata } from "next";
import Quiz from "@/components/Quiz";

export const metadata: Metadata = { title: "מה מתאים לי? שאלון של דקה", alternates: { canonical: "/quiz" }, description: "חמש שאלות קצרות על העור שלך, ובסוף המלצה לטיפול פנים אחד ולמה דווקא הוא." };
export default function QuizPage() {
  return <section className="quiz-sec quiz-page" data-hour="14:00"><span className="hour">14:00</span><Quiz page /></section>;
}
