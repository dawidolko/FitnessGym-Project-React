/* Daily calorie calculator with every step of the arithmetic shown. */
import { Link } from "react-router-dom";
import { ACTIVITY, energy, GOALS, LIMITS } from "../lib/energy";
import { useStored } from "../lib/useStored";
import { athletes } from "../data/athletes";
import { caloriesFaq } from "../data/faq";
import { Segmented, Select, Stepper } from "../ui/Fields";
import Faq from "../ui/Faq";
import PageHead from "../ui/PageHead";

const START = { sex: "female", age: 30, height: 170, weight: 68, activity: "light", goal: "keep" };
const check = (value) => {
  if (!value || !["female", "male"].includes(value.sex) || !ACTIVITY.some((item) => item.id === value.activity) || !GOALS.some((item) => item.id === value.goal)) return null;
  const out = { sex: value.sex, activity: value.activity, goal: value.goal };
  for (const [key, [low, high]] of Object.entries(LIMITS)) out[key] = Number.isFinite(value[key]) ? Math.min(high, Math.max(low, value[key])) : START[key];
  return out;
};
const kcal = (value) => Math.round(value).toLocaleString("en-GB");

export default function Calories() {
  const [person, setPerson] = useStored("fitnessgym-energy", START, check);
  const set = (key) => (value) => setPerson({ ...person, [key]: value });
  const result = energy(person);
  const goal = GOALS.find((item) => item.id === person.goal);
  const parts = [
    { id: "protein", name: "Protein", grams: result.protein, kcal: result.protein * 4 },
    { id: "carbs", name: "Carbohydrate", grams: result.carbs, kcal: result.carbs * 4 },
    { id: "fat", name: "Fat", grams: result.fat, kcal: result.fat * 9 },
  ];
  const all = parts.reduce((sum, item) => sum + item.kcal, 0);

  return (
    <>
      <PageHead title="Calorie calculator" lead="How much energy you use in a day, how much to eat for your goal, and how the number comes about." athlete={athletes.cable} court="arc" />
      <div className="wrap energy">
        <section className="energy__form" aria-labelledby="energy-form">
          <h2 id="energy-form">About you</h2>
          <Segmented label="Sex, as the formula uses it" value={person.sex} onChange={set("sex")} options={[{ id: "female", name: "Female" }, { id: "male", name: "Male" }]} />
          <div className="energy__three">
            <Stepper label="Age" value={person.age} onChange={(value) => set("age")(Math.round(value))} min={LIMITS.age[0]} max={LIMITS.age[1]} />
            <Stepper label="Height" value={person.height} onChange={set("height")} min={LIMITS.height[0]} max={LIMITS.height[1]} unit="cm" />
            <Stepper label="Weight" value={person.weight} onChange={set("weight")} min={LIMITS.weight[0]} max={LIMITS.weight[1]} unit="kg" />
          </div>
          <Select label="Activity in a normal week" value={person.activity} onChange={set("activity")} options={ACTIVITY} />
          <Segmented label="Goal" value={person.goal} onChange={set("goal")} options={GOALS} />
        </section>
        <section className="energy__result" aria-labelledby="energy-result">
          <h2 id="energy-result">Eat about</h2>
          <p className="energy__number" role="status">
            {kcal(result.target)} <small>kcal a day</small>
          </p>
          {result.floor && <p className="energy__floor">This is your resting need. The calculator never goes below it.</p>}
          <div className="energy__bar" aria-hidden="true">
            {parts.map((item) => (
              <i key={item.id} className={`is-${item.id}`} style={{ flexGrow: item.kcal }} />
            ))}
          </div>
          <ul className="energy__parts">
            {parts.map((item) => (
              <li key={item.id} className={`is-${item.id}`}>
                <span>{item.name}</span>
                <strong>{Math.round(item.grams)} g</strong>
                <span>{Math.round((item.kcal / all) * 100)}%</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
      <section className="wrap split">
        <h2>Your number, step by step</h2>
        <div>
          <ol className="steps">
            <li>
              <h3>At rest: {kcal(result.rest)} kcal</h3>
              <p>
                Mifflin-St Jeor: 10 × {person.weight} kg + 6.25 × {person.height} cm − 5 × {person.age} years {person.sex === "male" ? "+ 5" : "− 161"}
              </p>
            </li>
            <li>
              <h3>With your activity: {kcal(result.keep)} kcal</h3>
              <p>
                {kcal(result.rest)} × {result.factor} for {ACTIVITY.find((item) => item.id === person.activity).name.toLowerCase()}
              </p>
            </li>
            <li>
              <h3>For your goal: {kcal(result.target)} kcal</h3>
              <p>{goal.change === 0 ? "No change, your weight should stay where it is" : `${goal.change > 0 ? "10 per cent more" : "15 per cent less"}, a pace most people can keep for months`}</p>
            </li>
            <li>
              <h3>
                Split: {goal.protein} g of protein for each kilogram
              </h3>
              <p>Then 28 per cent of the energy from fat, and carbohydrate for the rest</p>
            </li>
          </ol>
          <p className="prose">
            Food is half of it. For the other half, <Link to="/workouts/">put a workout together</Link> or read <Link to="/blog/4/">what to do in the first four weeks</Link>.
          </p>
        </div>
      </section>
      <section className="wrap split">
        <h2>Questions about calories</h2>
        <Faq items={caloriesFaq} />
      </section>
    </>
  );
}
