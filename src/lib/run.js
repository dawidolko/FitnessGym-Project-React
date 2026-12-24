/*
 * The timer of a training. A run is a list of steps and one number, the time
 * since the start, so going on after a pause or a sleeping tab is always exact.
 */
import { repAt, PHASES } from "./figure";
import { exerciseOf, steps } from "./workout";

export const READY = 5;

export function makeRun(plan) {
  const list = steps(plan);
  return list.length ? [{ kind: "ready", item: list[0].item, index: 0, set: 1, seconds: READY }, ...list] : [];
}

/* Where the run is at a given time. */
export function locate(list, position) {
  let start = 0;
  for (let at = 0; at < list.length; at += 1) {
    const end = start + list[at].seconds;
    if (position < end) return { at, step: list[at], start, inside: position - start, left: end - position, done: false };
    start = end;
  }
  return { at: list.length, step: null, start, inside: 0, left: 0, done: true };
}

/* The time at which the step after or before the current one begins. Going back first returns to the start of the step. */
export function jump(list, position, by) {
  const here = locate(list, position);
  if (by > 0) return here.done ? here.start : here.start + here.step.seconds;
  if (here.done || here.inside < 2) return Math.max(0, here.start - (list[here.at - 1]?.seconds || 0));
  return here.start;
}

export const extend = (list, at, seconds) => list.map((step, index) => (index === at ? { ...step, seconds: step.seconds + seconds } : step));

/* The repetition being done, counted from one, and what to do now. */
export function repNow(step, inside) {
  if (!step || step.kind !== "work" || !step.item.reps) return { rep: 0, phase: "" };
  const { rep, phase } = repAt(exerciseOf(step.item.id).tempo, inside);
  return { rep: Math.min(step.item.reps, rep + 1), phase: PHASES[step.item.id][phase] };
}

/* What was really trained up to a position: finished sets and the weight moved in them. */
export function summary(list, skipped, position) {
  const { at } = locate(list, position);
  const sets = list.slice(0, at).filter((step, index) => step.kind === "work" && !skipped.includes(index));
  return { sets: sets.length, volume: sets.reduce((sum, { item }) => sum + (item.reps || 0) * item.weight, 0), reps: sets.reduce((sum, { item }) => sum + (item.reps || 0), 0) };
}
