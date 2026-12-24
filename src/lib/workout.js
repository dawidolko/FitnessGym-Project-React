/*
 * The workout builder's rules: the exercise library, ready plans, how long a
 * plan takes, changes to a plan, reading a stored plan safely, and the list of
 * work and rest steps the timer walks through.
 */
export const EXERCISES = [
  { id: "squat", name: "Back squat", muscle: "Legs", kit: "Barbell", reps: 8, weight: 40, tempo: [2.2, 0.3, 1.1, 0.5], cue: "Sit between your heels, keep the bar over the middle of the foot." },
  { id: "deadlift", name: "Deadlift", muscle: "Back", kit: "Barbell", reps: 5, weight: 60, tempo: [1.4, 0.4, 1.8, 0.5], cue: "Push the floor away. The bar stays close to the shins." },
  { id: "bench", name: "Bench press", muscle: "Chest", kit: "Barbell", reps: 8, weight: 40, tempo: [2, 0.4, 1.1, 0.4], cue: "Shoulder blades down and back, bar to the lower chest." },
  { id: "press", name: "Overhead press", muscle: "Shoulders", kit: "Barbell", reps: 8, weight: 25, tempo: [1.1, 0.4, 1.8, 0.4], cue: "Squeeze the glutes and move the head through at the top." },
  { id: "row", name: "Bent-over row", muscle: "Back", kit: "Barbell", reps: 10, weight: 35, tempo: [1, 0.4, 1.6, 0.4], cue: "Pull to the navel with a still back." },
  { id: "curl", name: "Biceps curl", muscle: "Arms", kit: "Barbell", reps: 12, weight: 15, tempo: [1.1, 0.3, 1.8, 0.3], cue: "Elbows stay at the ribs. Lower slowly." },
  { id: "pushup", name: "Push-up", muscle: "Chest", kit: "Bodyweight", reps: 12, weight: 0, tempo: [1.6, 0.2, 0.9, 0.3], cue: "One straight line from heels to head." },
  { id: "pullup", name: "Pull-up", muscle: "Back", kit: "Bodyweight", reps: 6, weight: 0, tempo: [1.2, 0.3, 1.9, 0.5], cue: "Start with the shoulders, finish with the chin over the bar." },
  { id: "lunge", name: "Split squat", muscle: "Legs", kit: "Dumbbells", reps: 10, weight: 16, tempo: [1.7, 0.3, 1, 0.3], cue: "Drop straight down, front knee over the foot. Then change legs." },
  { id: "plank", name: "Plank", muscle: "Core", kit: "Bodyweight", seconds: 40, weight: 0, cue: "Elbows under the shoulders, ribs in, breathe." },
];

export const MUSCLES = ["Legs", "Back", "Chest", "Shoulders", "Arms", "Core"];
export const KITS = ["Barbell", "Dumbbells", "Bodyweight"];
export const LIMITS = { sets: [1, 10], reps: [1, 30], seconds: [10, 300], weight: [0, 300], rest: [0, 300] };
export const MAX_ITEMS = 12;

export const exerciseOf = (id) => EXERCISES.find((exercise) => exercise.id === id);

const clamp = (value, [low, high], fallback) => {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(high, Math.max(low, number)) : fallback;
};

let counter = 0;
export function makeItem(id, over = {}) {
  const exercise = exerciseOf(id);
  counter += 1;
  return {
    key: `${id}-${Date.now().toString(36)}-${counter}`,
    id,
    sets: 3,
    rest: exercise.kit === "Barbell" ? 120 : 75,
    weight: exercise.weight,
    ...(exercise.seconds ? { seconds: exercise.seconds } : { reps: exercise.reps }),
    ...over,
  };
}

const plan = (id, name, text, items) => ({ id, name, text, items });
export const TEMPLATES = [
  plan("full-body", "Full body for beginners", "Three lifts, one hold. Two or three times a week with a day off between.", [["squat", { sets: 3, reps: 8, weight: 30 }], ["bench", { sets: 3, reps: 8, weight: 30 }], ["row", { sets: 3, reps: 10, weight: 25 }], ["plank", { sets: 3, seconds: 30, rest: 45 }]]),
  plan("strength", "Strength, five by five", "Few repetitions, long rest. Add 2.5 kg when all five sets work.", [["squat", { sets: 5, reps: 5, weight: 60, rest: 180 }], ["press", { sets: 5, reps: 5, weight: 30, rest: 150 }], ["deadlift", { sets: 2, reps: 5, weight: 80, rest: 180 }]]),
  plan("home", "At home, no equipment", "Bodyweight only. A door bar for the pull-ups helps, or leave them out.", [["pushup", { sets: 4, reps: 10, rest: 60 }], ["lunge", { sets: 3, reps: 12, weight: 0, rest: 60 }], ["pullup", { sets: 3, reps: 5, rest: 90 }], ["plank", { sets: 3, seconds: 45, rest: 45 }]]),
];

export const fromTemplate = (id) => {
  const template = TEMPLATES.find((item) => item.id === id) || TEMPLATES[0];
  return { name: template.name, items: template.items.map(([exercise, over]) => makeItem(exercise, over)) };
};

/* Whatever was stored, a plan that comes back is complete and within the limits. */
export function readPlan(value) {
  if (!value || typeof value !== "object" || !Array.isArray(value.items)) return null;
  const items = value.items
    .filter((item) => item && exerciseOf(item.id))
    .slice(0, MAX_ITEMS)
    .map((item) => {
      const base = makeItem(item.id);
      const length = base.seconds ? { seconds: clamp(item.seconds, LIMITS.seconds, base.seconds) } : { reps: clamp(item.reps, LIMITS.reps, base.reps) };
      return { ...base, sets: clamp(item.sets, LIMITS.sets, base.sets), rest: clamp(item.rest, LIMITS.rest, base.rest), weight: clamp(item.weight, LIMITS.weight, base.weight), ...length };
    });
  return { name: typeof value.name === "string" ? value.name.slice(0, 60) : "My workout", items };
}

export function change(plan, key, field, value) {
  return { ...plan, items: plan.items.map((item) => (item.key === key ? { ...item, [field]: clamp(value, LIMITS[field], item[field]) } : item)) };
}

export function move(plan, key, by) {
  const from = plan.items.findIndex((item) => item.key === key);
  const to = from + by;
  if (from < 0 || to < 0 || to >= plan.items.length) return plan;
  const items = plan.items.slice();
  items.splice(to, 0, items.splice(from, 1)[0]);
  return { ...plan, items };
}

/* A plan as a short text for a link, and back. The result goes through readPlan like anything stored. */
export const toLink = (plan) =>
  new URLSearchParams({ n: plan.name, p: plan.items.map((item) => [item.id, item.sets, item.reps || item.seconds, item.weight, item.rest].join("-")).join("_") }).toString();

export function fromLink(search) {
  const query = new URLSearchParams(search);
  if (!query.get("p")) return null;
  const items = query.get("p").split("_").map((part) => {
    const [id, sets, amount, weight, rest] = part.split("-");
    return { id, sets, reps: amount, seconds: amount, weight, rest };
  });
  const plan = readPlan({ name: query.get("n") || "Shared workout", items });
  return plan && plan.items.length ? plan : null;
}

export const repSeconds = (exercise) => (exercise.tempo ? exercise.tempo.reduce((sum, part) => sum + part, 0) : 1);

/* Seconds of work in one set. */
export const setSeconds = (item) => item.seconds || Math.round(item.reps * repSeconds(exerciseOf(item.id)));

/* The steps of the timer. There is no rest after the very last set. */
export function steps(plan) {
  const out = [];
  plan.items.forEach((item, index) => {
    for (let set = 1; set <= item.sets; set += 1) {
      out.push({ kind: "work", item, index, set, seconds: setSeconds(item) });
      if (item.rest > 0) out.push({ kind: "rest", item, index, set, seconds: item.rest });
    }
  });
  if (out.length && out[out.length - 1].kind === "rest") out.pop();
  return out;
}

export function totals(plan) {
  const list = steps(plan);
  return {
    seconds: list.reduce((sum, step) => sum + step.seconds, 0),
    sets: plan.items.reduce((sum, item) => sum + item.sets, 0),
    volume: plan.items.reduce((sum, item) => sum + item.sets * (item.reps || 0) * item.weight, 0),
    muscles: MUSCLES.map((name) => ({ name, sets: plan.items.filter((item) => exerciseOf(item.id).muscle === name).reduce((sum, item) => sum + item.sets, 0) })),
  };
}

export const clock = (seconds) => {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};
