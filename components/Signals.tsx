import { achievements } from "@/data/achievements";

/** Recognition, as a ruled list: figure on the left, what it was for on the right. */
export function Signals() {
  return (
    <section id="signals" className="section signals" aria-labelledby="signals-h">
      <header className="shead" data-reveal>
        <h2 id="signals-h">Signals</h2>
        <p>Ranks, wins and finals, stated as they happened.</p>
      </header>
      <ul className="signals__list">
        {achievements.map((a, i) => (
          <li key={a.label + a.value} className="signals__row" data-reveal style={{ ["--d" as string]: i % 3 }}>
            <span className="signals__v">{a.value}</span>
            <span className="signals__l">{a.label}</span>
            <span className="signals__d">{a.detail}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
