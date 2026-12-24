/*
 * Strength arithmetic: estimates of the one-rep maximum by three published
 * formulas, the working weights that follow from it, and the plates to load.
 */

/* Epley 1985, Brzycki 1993 and Lombardi 1989. All return the weight itself for one repetition. */
export const FORMULAS = [
  { id: "epley", name: "Epley", text: "w × (1 + r / 30)", run: (w, r) => (r === 1 ? w : w * (1 + r / 30)) },
  { id: "brzycki", name: "Brzycki", text: "w × 36 / (37 − r)", run: (w, r) => (w * 36) / (37 - r) },
  { id: "lombardi", name: "Lombardi", text: "w × r^0.10", run: (w, r) => w * Math.pow(r, 0.1) },
];

/* Share of the maximum and the repetitions most people manage with it, from the Epley formula. */
export const ZONES = [
  { share: 0.95, reps: "1 to 2", aim: "Maximal strength" },
  { share: 0.9, reps: "3", aim: "Maximal strength" },
  { share: 0.85, reps: "4 to 5", aim: "Strength" },
  { share: 0.8, reps: "6 to 7", aim: "Strength" },
  { share: 0.75, reps: "8 to 10", aim: "Muscle" },
  { share: 0.7, reps: "10 to 12", aim: "Muscle" },
  { share: 0.6, reps: "15 to 20", aim: "Endurance, technique" },
  { share: 0.5, reps: "warm-up", aim: "Warm-up" },
];

export function oneRepMax(weight, reps) {
  const results = FORMULAS.map((formula) => ({ ...formula, value: formula.run(weight, reps) }));
  const average = results.reduce((sum, item) => sum + item.value, 0) / results.length;
  return { results, average, low: Math.min(...results.map((item) => item.value)), high: Math.max(...results.map((item) => item.value)) };
}

export const roundTo = (value, step) => Math.round(value / step) * step;

export const PLATES = {
  kg: { bar: 20, step: 2.5, plates: [25, 20, 15, 10, 5, 2.5, 1.25] },
  lb: { bar: 45, step: 5, plates: [45, 35, 25, 10, 5, 2.5] },
};

/* Plates for one side of the bar, the largest first, and what is left over. */
export function platesPerSide(weight, unit = "kg") {
  const { bar, plates } = PLATES[unit];
  let rest = (weight - bar) / 2;
  const out = [];
  for (const plate of plates) {
    while (rest >= plate - 1e-9 && out.length < 12) {
      out.push(plate);
      rest -= plate;
    }
  }
  return { plates: out, missing: Math.max(0, rest) * 2 };
}

export const show = (value) => (Number.isInteger(value) ? String(value) : String(Math.round(value * 100) / 100));
