/* Unit tests of the calculators, the workout rules, the figure and the timetable. */
import { oneRepMax, platesPerSide, roundTo } from "./strength";
import { energy, problems, resting } from "./energy";
import { change, clock, EXERCISES, fromTemplate, fromLink, makeItem, move, readPlan, toLink, setSeconds, steps, TEMPLATES, totals } from "./workout";
import { joint, PHASES, pose, repAt } from "./figure";
import { CLASSES, clashes, filterClasses, KINDS, TRAINERS } from "../data/timetable";

describe("one-rep maximum", () => {
  test("known values: 100 kg for 5 repetitions", () => {
    const { results } = oneRepMax(100, 5);
    expect(results.map((item) => Math.round(item.value * 10) / 10)).toEqual([116.7, 112.5, 117.5]);
  });
  test("one repetition is the maximum itself", () => {
    oneRepMax(80, 1).results.forEach((item) => expect(item.value).toBeCloseTo(80));
  });
  test("plates add up to the weight", () => {
    for (let weight = 20; weight <= 250; weight += 2.5) {
      const { plates, missing } = platesPerSide(weight);
      expect(20 + 2 * plates.reduce((sum, plate) => sum + plate, 0) + missing).toBeCloseTo(weight);
      expect(missing).toBe(0);
    }
    expect(platesPerSide(100).plates).toEqual([25, 15]);
    expect(platesPerSide(225, "lb").plates).toEqual([45, 45]);
    expect(roundTo(81.3, 2.5)).toBe(82.5);
  });
});

describe("energy need", () => {
  const person = { sex: "male", age: 30, height: 180, weight: 80, activity: "moderate", goal: "keep" };
  test("Mifflin-St Jeor by hand", () => {
    expect(resting(person)).toBe(1780);
    expect(resting({ ...person, sex: "female" })).toBe(1614);
    expect(energy(person).keep).toBeCloseTo(2759);
  });
  test("protein, fat and carbohydrate add up to the target", () => {
    for (const goal of ["lose", "keep", "gain"]) {
      const result = energy({ ...person, goal });
      expect(result.protein * 4 + result.fat * 9 + result.carbs * 4).toBeCloseTo(result.target);
    }
  });
  test("the target never falls under the resting need", () => {
    const result = energy({ ...person, activity: "sitting", goal: "lose", weight: 50 });
    expect(result.target).toBeGreaterThanOrEqual(result.rest);
  });
  test("limits are named", () => {
    expect(problems(person)).toEqual({});
    expect(Object.keys(problems({ ...person, age: 12, weight: NaN }))).toEqual(["age", "weight"]);
  });
});

describe("workout", () => {
  test("templates hold known exercises and give a time", () => {
    TEMPLATES.forEach(({ id }) => {
      const plan = fromTemplate(id);
      expect(plan.items.length).toBeGreaterThan(2);
      expect(totals(plan).seconds).toBeGreaterThan(600);
    });
  });
  test("steps alternate and do not end with a rest", () => {
    const plan = { name: "x", items: [makeItem("squat", { sets: 2, rest: 60 }), makeItem("plank", { sets: 1, rest: 30 })] };
    expect(steps(plan).map((step) => step.kind)).toEqual(["work", "rest", "work", "rest", "work"]);
    expect(steps({ name: "", items: [] })).toEqual([]);
  });
  test("stored rubbish is repaired or refused", () => {
    expect(readPlan(null)).toBeNull();
    expect(readPlan({ items: "x" })).toBeNull();
    const plan = readPlan({ name: 5, items: [{ id: "squat", sets: 99, reps: "a", rest: -4 }, { id: "unknown" }, null] });
    expect(plan.items).toHaveLength(1);
    expect(plan.items[0]).toMatchObject({ sets: 10, reps: 8, rest: 0 });
    expect(plan.name).toBe("My workout");
  });
  test("moving and changing keep the other items", () => {
    const plan = fromTemplate("strength");
    const [a, b, d] = plan.items;
    expect(move(plan, a.key, 1).items.map((item) => item.key)).toEqual([b.key, a.key, d.key]);
    expect(move(plan, a.key, -1)).toBe(plan);
    expect(change(plan, b.key, "weight", 32.5).items[1].weight).toBe(32.5);
    expect(change(plan, b.key, "sets", 0).items[1].sets).toBe(1);
  });
  test("a link brings the same plan back", () => {
    const plan = fromTemplate("home");
    const strip = ({ key, ...rest }) => rest;
    expect(fromLink(toLink(plan)).items.map(strip)).toEqual(plan.items.map(strip));
    expect(fromLink("")).toBeNull();
    expect(fromLink("p=nothing-1-1-1-1")).toBeNull();
  });
  test("times", () => {
    expect(setSeconds(makeItem("plank", { seconds: 40 }))).toBe(40);
    expect(clock(0)).toBe("0:00");
    expect(clock(75.2)).toBe("1:16");
  });
});

describe("figure", () => {
  test("limbs keep their length through every repetition", () => {
    EXERCISES.forEach(({ id }) => {
      for (let t = 0; t <= 1; t += 0.05) {
        const p = pose(id, t);
        const reach = Math.hypot(p.hip[0] - p.ankle[0], p.hip[1] - p.ankle[1]);
        expect(reach).toBeLessThanOrEqual(166.5);
        [p.head, p.hip, p.knee, p.elbow, p.hand, p.shoulder].flat().forEach((value) => expect(Number.isFinite(value)).toBe(true));
        expect(Math.max(p.ankle[1], p.knee[1])).toBeLessThanOrEqual(396);
      }
    });
  });
  test("a joint sits at both limb lengths", () => {
    const knee = joint([0, 0], [100, 0], 80, 60, 1);
    expect(Math.hypot(...knee)).toBeCloseTo(80);
    expect(Math.hypot(knee[0] - 100, knee[1])).toBeCloseTo(60);
  });
  test("repetitions count up with the tempo", () => {
    const tempo = [2, 1, 1, 0];
    expect(repAt(tempo, 0)).toMatchObject({ t: 0, rep: 0, phase: "there" });
    expect(repAt(tempo, 2.5)).toMatchObject({ t: 1, rep: 0, phase: "hold" });
    expect(repAt(tempo, 4.1).rep).toBe(1);
    EXERCISES.filter((item) => item.tempo).forEach((item) => expect(PHASES[item.id]).toBeTruthy());
  });
});

describe("timetable", () => {
  test("ids are unique and refer to known kinds and trainers", () => {
    expect(new Set(CLASSES.map((item) => item.id)).size).toBe(CLASSES.length);
    CLASSES.forEach((item) => {
      expect(KINDS.some((kind) => kind.id === item.kind)).toBe(true);
      expect(TRAINERS).toContain(item.trainer);
    });
  });
  test("filters combine", () => {
    const list = filterClasses(CLASSES, { kind: "combat", part: "evening" });
    expect(list.length).toBeGreaterThan(0);
    list.forEach((item) => expect(item.kind === "combat" && item.start >= 1020).toBe(true));
    expect(filterClasses(CLASSES, { saved: [] })).toEqual([]);
  });
  test("overlapping classes are found", () => {
    expect(clashes(CLASSES.map((item) => item.id)).every(([a, b]) => a.day === b.day)).toBe(true);
  });
  test("no trainer teaches two classes at once", () => {
    const pairs = clashes(CLASSES.map((item) => item.id));
    expect(pairs.filter(([a, b]) => a.trainer === b.trainer)).toEqual([]);
  });
});
