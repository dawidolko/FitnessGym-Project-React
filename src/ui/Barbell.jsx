/*
 * A barbell seen from the front with the plates of a given weight, in the
 * colours used in competition. Used behind the athlete on the home page and
 * next to every weight that has to be loaded.
 */
import { platesPerSide, show } from "../lib/strength";

const SIZE = { 45: [330, 46], 35: [330, 40], 25: [330, 46], 20: [330, 40], 15: [330, 34], 10: [286, 30], 5: [220, 24], 2.5: [176, 20], 1.25: [140, 16] };
const TONE = { kg: { 25: "red", 20: "blue", 15: "yellow", 10: "green", 5: "white", 2.5: "red", 1.25: "steel" }, lb: { 45: "blue", 35: "yellow", 25: "green", 10: "white", 5: "steel", 2.5: "red" } };

export function plateTone(plate, unit = "kg") {
  return TONE[unit][plate];
}

/* The drawing alone, around the point 0 0, for use inside another picture. */
export function BarbellShape({ weight, unit = "kg", animate = false }) {
  const { plates } = platesPerSide(weight, unit);
  let at = 0;
  const stack = plates.map((plate, index) => {
    const [height, width] = SIZE[plate];
    const x = at;
    at += width + 3;
    return { key: `${index}-${plate}`, plate, height, width, x };
  });
  return (
    <g className="barbell">
      <rect className="barbell__bar" x="-378" y="-8" width="756" height="16" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <rect className="barbell__sleeve" x="362" y="-14" width="176" height="28" rx="4" />
          <rect className="barbell__collar" x="352" y="-26" width="16" height="52" rx="4" />
          {stack.map((item) => (
            <g key={item.key} transform={`translate(${370 + item.x} 0)`}>
              <g className={animate ? "barbell__plate is-new" : "barbell__plate"}>
                <rect className={`tone-${plateTone(item.plate, unit)}`} y={-item.height / 2} width={item.width} height={item.height} rx="8" />
                <rect className="barbell__shade" x={item.width * 0.62} y={-item.height / 2} width={item.width * 0.38} height={item.height} rx="7" />
              </g>
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export default function Barbell({ weight, unit = "kg" }) {
  const { plates, missing } = platesPerSide(weight, unit);
  const text = plates.length ? `${plates.map(show).join(" + ")} ${unit} on each side` : "empty bar";
  return (
    <figure className="load">
      <svg viewBox="-560 -175 1120 350" role="img" aria-label={`Barbell with ${text}`}>
        <BarbellShape weight={weight} unit={unit} animate />
      </svg>
      <figcaption>
        {plates.length ? `Each side: ${plates.map(show).join(" + ")} ${unit}` : "The empty bar"}
        {missing > 0.01 && `, ${show(missing)} ${unit} short`}
      </figcaption>
    </figure>
  );
}
