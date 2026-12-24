/*
 * The home page scene: an athlete squats a loaded bar while the board under
 * the platform counts sets, repetitions and the rest. The visitor can load the
 * bar and stop the set. With reduced motion the scene stands still until asked.
 */
import { useEffect, useRef, useState } from "react";
import { SET, setAt } from "../lib/set";
import { platesPerSide, show } from "../lib/strength";
import { isCalm } from "../lib/useCalm";
import { BarbellShape } from "./Barbell";
import { Stepper } from "./Fields";
import Icon from "./Icon";
import squat from "../assets/cut/squat.webp";

const START = 3.4;

export default function SetStage({ children }) {
  const [weight, setWeight] = useState(100);
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(() => setAt(START));
  const lift = useRef(null);
  const seconds = useRef(START);

  useEffect(() => {
    if (!isCalm()) setPlaying(true);
  }, []);

  useEffect(() => {
    const draw = () => {
      const next = setAt(seconds.current);
      lift.current.style.transform = `translate3d(0, ${(next.depth * 13).toFixed(3)}%, 0)`;
      setNow((old) => (old.rep === next.rep && old.set === next.set && old.phase === next.phase && old.left === next.left ? old : next));
    };
    draw();
    if (!playing) return undefined;
    let frame;
    let last = performance.now();
    const step = (time) => {
      seconds.current += Math.min(0.1, (time - last) / 1000);
      last = time;
      draw();
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  const { plates } = platesPerSide(weight);
  return (
    <div className="stage">
      <div className="wrap stage__row">
        <div className="stage__text">{children}</div>
        <div className="stage__scene">
          <p className={`stage__count${now.resting ? " is-rest" : ""}`} aria-hidden="true" key={`${now.set}-${now.resting ? "rest" : now.rep}`}>
            {now.resting ? now.left : now.rep}
          </p>
          <div className="stage__lift" ref={lift}>
            <svg className="stage__bar" viewBox="-620 -170 1240 340" aria-hidden="true" focusable="false">
              <BarbellShape weight={weight} animate />
            </svg>
            <img src={squat} width="560" height="1040" alt="Woman squatting with a barbell on the shoulders" fetchpriority="high" />
          </div>
        </div>
      </div>
      <div className="board">
        <div className="wrap board__row">
          <dl className="board__cells">
            <div>
              <dt>Set</dt>
              <dd>
                {now.set} <small>of {SET.sets}</small>
              </dd>
            </div>
            <div>
              <dt>Rep</dt>
              <dd>
                {now.rep} <small>of {SET.reps}</small>
              </dd>
            </div>
            <div className="board__phase">
              <dt>Now</dt>
              <dd>{now.phase}</dd>
            </div>
            <div className={now.resting ? "is-on" : undefined}>
              <dt>Rest</dt>
              <dd>0:{String(now.left).padStart(2, "0")}</dd>
            </div>
          </dl>
          <div className="board__load">
            <Stepper label="Weight on the bar" value={weight} onChange={setWeight} min={20} max={220} step={10} unit="kg" />
            <p>{plates.length ? `Each side: ${plates.map(show).join(" + ")}` : "The empty bar"}</p>
          </div>
          <button type="button" className="button button--line board__play" onClick={() => setPlaying(!playing)}>
            <Icon name={playing ? "pause" : "play"} />
            {playing ? "Pause" : "Play"}
          </button>
        </div>
      </div>
    </div>
  );
}
