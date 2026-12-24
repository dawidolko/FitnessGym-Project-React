/* The training timer: where a run is, moving between steps, and what counts as done. */
import { extend, jump, locate, makeRun, READY, repNow, summary } from "./run";
import { setAt, SET } from "./set";
import { fromTemplate, makeItem, setSeconds } from "./workout";

const plan = { name: "Test", items: [makeItem("squat", { sets: 2, reps: 5, weight: 50, rest: 60 }), makeItem("plank", { sets: 1, seconds: 30, rest: 30 })] };
const run = makeRun(plan);
const work = setSeconds(plan.items[0]);

test("a run starts with a countdown and ends without a rest", () => {
  expect(run.map((step) => step.kind)).toEqual(["ready", "work", "rest", "work", "rest", "work"]);
  expect(makeRun({ name: "", items: [] })).toEqual([]);
  expect(makeRun(fromTemplate("strength")).length).toBeGreaterThan(10);
});

test("position to step", () => {
  expect(locate(run, 0).step.kind).toBe("ready");
  expect(locate(run, READY).step.kind).toBe("work");
  expect(locate(run, READY + work + 1)).toMatchObject({ at: 2, inside: 1, left: 59 });
  expect(locate(run, 9999).done).toBe(true);
});

test("next, back and a longer rest", () => {
  expect(jump(run, READY + 3, 1)).toBe(READY + work);
  expect(jump(run, READY + 10, -1)).toBe(READY);
  expect(jump(run, READY + 1, -1)).toBe(0);
  expect(locate(extend(run, 2, 15), READY + work).left).toBe(75);
});

test("repetitions are counted from one and never pass the goal", () => {
  expect(repNow(run[1], 0).rep).toBe(1);
  expect(repNow(run[1], work + 5).rep).toBe(5);
  expect(repNow(run[5], 3).rep).toBe(0);
});

test("skipped sets are not in the summary", () => {
  expect(summary(run, [], 9999)).toEqual({ sets: 3, volume: 500, reps: 10 });
  expect(summary(run, [3], 9999)).toEqual({ sets: 2, volume: 250, reps: 5 });
  expect(summary(run, [], READY + 1).sets).toBe(0);
});

test("the set on the home page repeats", () => {
  expect(setAt(0)).toMatchObject({ set: 1, rep: 1, resting: false });
  const block = 4.1 * SET.reps + SET.rest;
  expect(setAt(4.1 * SET.reps + 0.5)).toMatchObject({ resting: true, left: SET.rest });
  expect(setAt(block * SET.sets + 0.1)).toMatchObject({ set: 1, rep: 1 });
});
