import type { Metadata } from "next";
import Thanks from "@/components/Thanks";

export const metadata: Metadata = { title: "התור נקבע", robots: { index: false, follow: false } };
export default function ThanksPage() {
  return <section className="book dark book-page thanks" data-hour="19:00"><Thanks /></section>;
}
