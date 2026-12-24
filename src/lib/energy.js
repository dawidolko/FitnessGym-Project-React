/*
 * Daily energy need: resting expenditure by the Mifflin-St Jeor equation
 * (1990) times an activity factor, then the change for a goal and a split
 * into protein, fat and carbohydrate.
 */
export const ACTIVITY = [
  { id: "sitting", name: "Mostly sitting", text: "Desk work, little walking", factor: 1.2 },
  { id: "light", name: "Lightly active", text: "Training 1 to 3 days a week", factor: 1.375 },
  { id: "moderate", name: "Moderately active", text: "Training 3 to 5 days a week", factor: 1.55 },
  { id: "very", name: "Very active", text: "Hard training 6 or 7 days a week", factor: 1.725 },
  { id: "extra", name: "Extremely active", text: "Physical work and daily training", factor: 1.9 },
];

export const GOALS = [
  { id: "lose", name: "Lose weight", change: -0.15, protein: 2 },
  { id: "keep", name: "Keep weight", change: 0, protein: 1.6 },
  { id: "gain", name: "Gain muscle", change: 0.1, protein: 1.8 },
];

export const LIMITS = { age: [18, 90], height: [130, 220], weight: [40, 220] };

export function resting({ sex, age, height, weight }) {
  return 10 * weight + 6.25 * height - 5 * age + (sex === "male" ? 5 : -161);
}

export function energy(person) {
  const rest = resting(person);
  const activity = ACTIVITY.find((item) => item.id === person.activity) || ACTIVITY[1];
  const goal = GOALS.find((item) => item.id === person.goal) || GOALS[1];
  const keep = rest * activity.factor;
  const target = Math.max(rest, keep * (1 + goal.change));
  const protein = goal.protein * person.weight;
  const fat = (target * 0.28) / 9;
  const carbs = Math.max(0, (target - protein * 4 - fat * 9) / 4);
  return { rest, keep, target, factor: activity.factor, floor: target === rest && goal.change < 0, protein, fat, carbs };
}

export function problems(person) {
  const names = { age: "Age", height: "Height", weight: "Weight" };
  const units = { age: "years", height: "cm", weight: "kg" };
  const out = {};
  for (const [key, [low, high]] of Object.entries(LIMITS)) {
    if (!Number.isFinite(person[key]) || person[key] < low || person[key] > high) out[key] = `${names[key]} from ${low} to ${high} ${units[key]}`;
  }
  return out;
}
