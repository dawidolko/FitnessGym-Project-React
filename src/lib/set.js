/*
 * The set shown on the home page as a function of time: three sets of five
 * squats with a short rest between them, then from the beginning again.
 */
import { PHASES, repAt } from "./figure";
import { repSeconds, exerciseOf } from "./workout";

export const SET = { exercise: "squat", sets: 3, reps: 5, rest: 10 };

/* What happens after a number of seconds: { resting, set, rep, phase, depth, left }. */
export function setAt(seconds, { exercise, sets, reps, rest } = SET) {
  const { tempo } = exerciseOf(exercise);
  const one = repSeconds({ tempo });
  const block = one * reps + rest;
  const inside = ((seconds % (block * sets)) + block * sets) % (block * sets);
  const index = Math.floor(inside / block);
  const at = inside - index * block;
  if (at >= one * reps) return { resting: true, set: index + 1, rep: reps, phase: "Rest", depth: 0, left: Math.max(1, Math.ceil(block - at)) };
  const { t, phase } = repAt(tempo, at);
  return { resting: false, set: index + 1, rep: Math.min(reps, Math.floor(at / one) + 1), phase: PHASES[exercise][phase], depth: t, left: rest };
}
