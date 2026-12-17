import { SERIES } from "@/lib/site";

export default function SeriesTickets({ title }: { title: string }) {
  return (
    <section className="series sec" aria-labelledby="series-h">
      <h2 id="series-h">{title}</h2>
      <ul>{SERIES.map((s) => <li className="cut" key={s.count}><b>{s.count}</b><div><h3>{s.name}</h3><p>{s.text}</p><p className="series-p">{s.price} <span className="tag">לדוגמה</span></p></div></li>)}</ul>
    </section>
  );
}
