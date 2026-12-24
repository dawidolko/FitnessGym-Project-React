/* One-rep max calculator: three formulas side by side, working weights and the plates for each. */
import { useState } from "react";
import { Link } from "react-router-dom";
import { oneRepMax, PLATES, platesPerSide, roundTo, show, ZONES } from "../lib/strength";
import { useStored } from "../lib/useStored";
import { athletes } from "../data/athletes";
import { maxFaq } from "../data/faq";
import { Segmented, Stepper } from "../ui/Fields";
import Barbell from "../ui/Barbell";
import Faq from "../ui/Faq";
import PageHead from "../ui/PageHead";

const START = { weight: 80, reps: 5, unit: "kg" };
const RANGE = { kg: [20, 400], lb: [45, 880] };
const check = (value) =>
  value && RANGE[value.unit] && Number.isFinite(value.weight) && Number.isFinite(value.reps)
    ? { unit: value.unit, weight: Math.min(RANGE[value.unit][1], Math.max(RANGE[value.unit][0], value.weight)), reps: Math.min(12, Math.max(1, Math.round(value.reps))) }
    : null;

export default function OneRepMax() {
  const [form, setForm] = useStored("fitnessgym-max", START, check);
  const [share, setShare] = useState(0.8);
  const { weight, reps, unit } = form;
  const { step, bar } = PLATES[unit];
  const { results, average, low, high } = oneRepMax(weight, reps);
  const span = Math.max(high - low, 0.01);
  const load = Math.max(bar, roundTo(average * share, step));
  const units = (next) => {
    if (next === unit) return;
    const factor = next === "lb" ? 2.20462 : 1 / 2.20462;
    setForm({ ...form, unit: next, weight: Math.max(PLATES[next].bar, roundTo(weight * factor, PLATES[next].step)) });
  };

  return (
    <>
      <PageHead title="One-rep max calculator" lead="Enter a weight you lifted for a few clean repetitions. You get the estimated maximum and the weights to train with." athlete={athletes.deadlift} court="corner" />
      <div className="wrap max">
        <section className="max__form" aria-labelledby="max-form">
          <h2 id="max-form">Your best set</h2>
          <Stepper label="Weight" value={weight} onChange={(value) => setForm({ ...form, weight: value })} min={RANGE[unit][0]} max={RANGE[unit][1]} step={step} unit={unit} />
          <Stepper label="Repetitions, 1 to 12" value={reps} onChange={(value) => setForm({ ...form, reps: Math.round(value) })} min={1} max={12} />
          <Segmented label="Unit" value={unit} onChange={units} options={[{ id: "kg", name: "Kilograms" }, { id: "lb", name: "Pounds" }]} />
        </section>
        <section className="max__result" aria-labelledby="max-result">
          <h2 id="max-result">Estimated maximum</h2>
          <p className="max__number" role="status">
            {Math.round(average)} <small>{unit}</small>
          </p>
          <p>Average of three formulas{reps === 1 ? "" : `, between ${Math.round(low)} and ${Math.round(high)} ${unit}`}.</p>
          <ul className="max__formulas">
            {results.map((item) => (
              <li key={item.id}>
                <strong>{item.name}</strong>
                <span>{item.text}</span>
                <b>{item.value.toFixed(1)}</b>
                <i aria-hidden="true">
                  <span style={{ left: reps === 1 ? "50%" : `${((item.value - low) / span) * 100}%` }} />
                </i>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="wrap zones" aria-labelledby="zones-title">
        <div className="zones__load">
          <h2 id="zones-title">Weights to train with</h2>
          <p>Choose a line to load the bar. The weights are rounded to plates you can really put on.</p>
          <p className="zones__weight">
            {show(load)} <small>{unit}</small>
          </p>
          <Barbell weight={load} unit={unit} />
        </div>
        <table className="zones__table">
          <caption className="sr">Shares of the maximum with repetitions, weights and plates</caption>
          <thead>
            <tr>
              <th scope="col">Share</th>
              <th scope="col">Weight</th>
              <th scope="col">Reps</th>
              <th scope="col">Good for</th>
              <th scope="col" className="zones__plates">
                Plates on each side
              </th>
            </tr>
          </thead>
          <tbody>
            {ZONES.map((zone) => {
              const value = Math.max(bar, roundTo(average * zone.share, step));
              const { plates } = platesPerSide(value, unit);
              return (
                <tr key={zone.share} className={share === zone.share ? "is-on" : undefined}>
                  <th scope="row">
                    <button type="button" aria-pressed={share === zone.share} onClick={() => setShare(zone.share)}>
                      {Math.round(zone.share * 100)}%<span className="sr">, load this weight</span>
                    </button>
                  </th>
                  <td>
                    {show(value)} {unit}
                  </td>
                  <td>{zone.reps}</td>
                  <td>{zone.aim}</td>
                  <td className="zones__plates">{plates.length ? plates.map(show).join(" + ") : "empty bar"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <section className="wrap split">
        <h2>How the number is made</h2>
        <div className="prose">
          <p>
            Your one-rep max is the heaviest weight you could lift once with good form. Trying it is hard on the joints and needs a spotter, so most people estimate it from an easier set. In the formulas <strong>w</strong> is the weight and <strong>r</strong> the number of repetitions.
          </p>
          <p>
            Epley (1985) adds one thirtieth of the weight for every repetition. Brzycki (1993) divides by a number that falls as the repetitions rise. Lombardi (1989) uses a power of the repetitions. The page asks for twelve repetitions at most, because above that the estimates stop being useful.
          </p>
          <p>
            Next step: take the 75 per cent weight into the <Link to="/workouts/">workout builder</Link>, or read <Link to="/blog/6/">how to add weight week after week</Link>.
          </p>
        </div>
      </section>
      <section className="wrap split">
        <h2>Questions about the maximum</h2>
        <Faq items={maxFaq} />
      </section>
    </>
  );
}
