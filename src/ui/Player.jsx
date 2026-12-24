/*
 * Full-screen training: the figure sets the pace, the counter follows it, the
 * rest runs by itself. Lives in a modal dialog, so nothing of the site is
 * above or beside it. Keeps the screen awake where the browser allows it.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { clock, exerciseOf, setSeconds, totals } from "../lib/workout";
import { extend, jump, locate, makeRun, repNow, summary } from "../lib/run";
import { show } from "../lib/strength";
import Court from "./Court";
import Icon from "./Icon";
import Lifter from "./Lifter";

function makeSound() {
  const Audio = window.AudioContext || window.webkitAudioContext;
  const context = Audio ? new Audio() : null;
  return (pitch, length = 0.09, volume = 0.18) => {
    if (!context) return;
    context.resume?.();
    const tone = context.createOscillator();
    const gain = context.createGain();
    tone.frequency.value = pitch;
    gain.gain.setValueAtTime(volume, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + length);
    tone.connect(gain).connect(context.destination);
    tone.start();
    tone.stop(context.currentTime + length);
  };
}

const amount = (item) => `${item.reps ? `${item.reps} reps` : `${item.seconds} seconds`}${item.weight ? `, ${show(item.weight)} kg` : ""}`;

export default function Player({ plan, onClose, onFinish }) {
  const dialog = useRef(null);
  const [list, setList] = useState(() => makeRun(plan));
  const [playing, setPlaying] = useState(true);
  const [sound, setSound] = useState(true);
  const [position, setPosition] = useState(0);
  const live = useRef({ position: 0, skipped: [], beep: null, last: "", told: false });
  const here = locate(list, position);
  const { step, inside, left, at, done } = here;
  const count = repNow(step, inside);

  const go = useCallback((next) => {
    live.current.position = next;
    setPosition(next);
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node.open) node.showModal();
    /* The space bar should pause from the first moment, not switch the sound. */
    node.querySelector(".player__bar .button--main")?.focus({ focusVisible: false });
    document.documentElement.classList.add("is-training");
    let lock;
    const awake = () => document.visibilityState === "visible" && navigator.wakeLock?.request("screen").then((value) => (lock = value)).catch(() => undefined);
    awake();
    document.addEventListener("visibilitychange", awake);
    return () => {
      document.removeEventListener("visibilitychange", awake);
      document.documentElement.classList.remove("is-training");
      lock?.release?.();
    };
  }, []);

  useEffect(() => {
    if (!playing || done) return undefined;
    let last = performance.now();
    const timer = window.setInterval(() => {
      const time = performance.now();
      live.current.position += (time - last) / 1000;
      last = time;
      setPosition(live.current.position);
    }, 100);
    return () => window.clearInterval(timer);
  }, [playing, done]);

  /* Sounds: a tick for a repetition, three short ones before a change, a high one when work starts. */
  const second = Math.ceil(left);
  const mark = done ? "done" : `${at}-${step.kind === "work" && step.item.reps ? count.rep : second <= 3 ? `s${second}` : ""}`;
  useEffect(() => {
    const now = live.current;
    if (now.last === mark) return;
    const before = now.last.split("-")[0];
    now.last = mark;
    if (!sound || !playing) return;
    now.beep = now.beep || makeSound();
    if (mark === "done") now.beep(880, 0.5);
    else if (before !== mark.split("-")[0]) now.beep(step.kind === "work" ? 880 : 440, 0.3);
    else now.beep(step.kind === "work" && step.item.reps ? 520 : 660);
    if (before !== mark.split("-")[0]) navigator.vibrate?.(step?.kind === "work" ? 200 : 80);
  }, [mark, playing, sound, step]);

  const result = done ? summary(list, live.current.skipped, position) : null;
  useEffect(() => {
    if (!done || live.current.told) return;
    live.current.told = true;
    onFinish({ name: plan.name, ...summary(list, live.current.skipped, live.current.position), date: new Date().toISOString() });
  }, [done, list, onFinish, plan.name]);

  const next = () => {
    /* A set that is ended before half of it was done does not count. */
    if (step?.kind === "work" && inside < step.seconds / 2) live.current.skipped.push(at);
    go(jump(list, live.current.position, 1));
  };
  const back = () => {
    const to = jump(list, live.current.position, -1);
    live.current.skipped = live.current.skipped.filter((index) => index < locate(list, to).at);
    go(to);
  };
  const pace = useCallback(() => {
    const now = locate(list, live.current.position);
    return now.step?.kind === "work" ? now.inside : null;
  }, [list]);

  const upcoming = useMemo(() => {
    if (!step) return null;
    const following = list.slice(at + 1).find((item) => item.kind === "work");
    return step.kind === "work" ? following : following || step;
  }, [at, list, step]);
  const shown = done ? null : step.kind === "work" ? step : upcoming || step;
  const exercise = shown && exerciseOf(shown.item.id);
  const length = list.reduce((sum, item) => sum + item.seconds, 0);

  return (
    <dialog
      className={`player${step ? ` is-${step.kind}` : " is-done"}`}
      ref={dialog}
      aria-label={`Training: ${plan.name}`}
      onClose={onClose}
      onKeyDown={(event) => {
        if (done || event.target.closest("button")) return;
        if (event.key === " ") {
          event.preventDefault();
          setPlaying(!playing);
        } else if (event.key === "ArrowRight") next();
        else if (event.key === "ArrowLeft") back();
      }}>
      <Court view="centre" />
      <div className="player__top">
        <p className="player__name">{plan.name}</p>
        <div className="player__tools">
          <button type="button" className="icon-button" aria-pressed={sound} aria-label="Sound" onClick={() => setSound(!sound)}>
            <Icon name={sound ? "sound" : "mute"} />
          </button>
          <button type="button" className="icon-button" aria-label="End the training" onClick={() => dialog.current.close()}>
            <Icon name="close" />
          </button>
        </div>
      </div>
      <div className="player__line" aria-hidden="true">
        {list.map((item, index) => (
          <i key={`${item.kind}-${item.index}-${item.set}`} className={`is-${item.kind}`} style={{ flexGrow: item.seconds, "--share": index < at ? 1 : index > at || done ? 0 : inside / item.seconds, ...(done && { "--share": 1 }) }} />
        ))}
      </div>
      <p className="sr" role="status">
        {done ? "Training finished" : step.kind === "work" ? `${exercise.name}, set ${step.set} of ${step.item.sets}, ${amount(step.item)}` : step.kind === "rest" ? `Rest, ${step.seconds} seconds` : "Get ready"}
      </p>
      {done ? (
        <div className="player__end">
          <h2>Training finished</h2>
          <dl>
            <div>
              <dt>Sets</dt>
              <dd>{result.sets}</dd>
            </div>
            <div>
              <dt>Repetitions</dt>
              <dd>{result.reps}</dd>
            </div>
            <div>
              <dt>Weight moved</dt>
              <dd>
                {show(result.volume)} <small>kg</small>
              </dd>
            </div>
          </dl>
          <p>It is noted under your plans on this device. Next time, add a repetition or the smallest plates.</p>
          <button type="button" className="button button--main" onClick={() => dialog.current.close()}>
            Back to the plan
          </button>
        </div>
      ) : (
        <div className="player__body">
          <div className="player__figure">
            <Lifter id={shown.item.id} weight={shown.item.weight} clock={pace} />
          </div>
          <div className="player__info">
            <p className="player__state">{step.kind === "work" ? `Set ${step.set} of ${step.item.sets}` : step.kind === "rest" ? "Rest" : "Get ready"}</p>
            <p className="player__number">{step.kind === "work" && step.item.reps ? count.rep : clock(left)}</p>
            <p className="player__phase">{step.kind === "work" ? (step.item.reps ? `of ${step.item.reps}: ${count.phase}` : "Hold") : `Next: set ${shown.set} of ${shown.item.sets}`}</p>
            <h2>{exercise.name}</h2>
            <p className="player__cue">
              {amount(shown.item)}. {exercise.cue}
            </p>
          </div>
        </div>
      )}
      {!done && (
        <div className="player__bar">
          <p className="player__left">{clock(Math.max(0, length - position))} left</p>
          <div>
            <button type="button" className="icon-button" aria-label="Back" onClick={back}>
              <Icon name="left" />
            </button>
            <button type="button" className="button button--main" onClick={() => setPlaying(!playing)}>
              <Icon name={playing ? "pause" : "play"} />
              {playing ? "Pause" : "Go on"}
            </button>
            <button type="button" className="button button--line" onClick={next}>
              {step.kind === "work" ? "Set done" : "Skip"}
              <Icon name="right" />
            </button>
          </div>
          {step.kind === "rest" ? (
            <button type="button" className="button button--line player__more" onClick={() => setList(extend(list, at, 15))}>
              <Icon name="plus" /> 15 s rest
            </button>
          ) : (
            <span className="player__more" />
          )}
        </div>
      )}
    </dialog>
  );
}

export const planLine = (plan) => {
  const sum = totals(plan);
  return `${sum.sets} ${sum.sets === 1 ? "set" : "sets"}, about ${Math.max(1, Math.round(sum.seconds / 60))} min`;
};
export { amount, setSeconds };
