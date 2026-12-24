/*
 * The moving figure. Given an exercise it plays the repetition by itself, or
 * stands where the time from outside puts it. The drawing is changed in place
 * without rendering React again for every frame.
 */
import { useEffect, useMemo, useRef } from "react";
import { pose, repAt } from "../lib/figure";
import { ORDER, shapes } from "../lib/figureShapes";
import { exerciseOf } from "../lib/workout";
import { platesPerSide } from "../lib/strength";
import { isCalm } from "../lib/useCalm";

export default function Lifter({ id, weight, playing = false, clock, still = 0.55, label }) {
  const svg = useRef(null);
  const exercise = exerciseOf(id);
  const plate = exercise.kit === "Barbell" ? platesPerSide(weight ?? exercise.weight).plates[0] || 0 : 0;
  const first = useMemo(() => shapes(pose(id, still), plate), [id, plate, still]);

  useEffect(() => {
    const nodes = Object.fromEntries(ORDER.map((name) => [name, svg.current.querySelector(`[data-part="${name}"]`)]));
    const draw = (t) => {
      const next = shapes(pose(id, t), plate);
      for (const name of ORDER) nodes[name].setAttribute("d", next[name]);
    };
    if ((!playing && !clock) || (isCalm() && !clock)) {
      draw(still);
      return undefined;
    }
    let frame;
    const start = performance.now();
    const step = (now) => {
      const seconds = clock ? clock() : (now - start) / 1000;
      draw(seconds === null ? 0 : repAt(exercise.tempo, seconds).t);
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [id, plate, playing, clock, still, exercise]);

  const wide = ["pushup", "plank", "bench"].includes(id);
  return (
    <svg ref={svg} className="lifter" viewBox={wide ? "84 176 400 240" : "112 0 400 416"} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
      <path className="lifter__floor" d="M0 400H600" />
      {ORDER.map((name) => (
        <path key={name} data-part={name} className={`lifter__${name} plate-${String(plate).replace(".", "_")}`} d={first[name]} />
      ))}
    </svg>
  );
}
