import type { ReactNode } from "react";

export default function Plain({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return <section className="plain sec"><h1>{title}</h1><div><p className="sm mut">עודכן: {updated}</p>{children}</div></section>;
}
