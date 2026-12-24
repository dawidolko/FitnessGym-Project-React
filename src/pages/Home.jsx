/* Home page: the running set, today's classes, exercises to try, trainers, memberships and the blog. */
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CLASSES, DAYS } from "../data/timetable";
import { PEOPLE } from "../data/trainers";
import { POSTS } from "../data/articles";
import { EXERCISES, exerciseOf } from "../lib/workout";
import { oneRepMax, roundTo, show } from "../lib/strength";
import { useWeek } from "../lib/useWeek";
import { Chips, Stepper } from "../ui/Fields";
import ClassList from "../ui/ClassList";
import Court from "../ui/Court";
import Icon from "../ui/Icon";
import Lifter from "../ui/Lifter";
import Plans from "../ui/Plans";
import SetStage from "../ui/SetStage";

const TRY = ["squat", "deadlift", "bench", "press", "row", "pullup", "pushup", "lunge"];

function Today() {
  const [day, setDay] = useState(0);
  const [today, setToday] = useState(-1);
  const [saved, toggle] = useWeek();
  useEffect(() => {
    const now = new Date().getDay() - 1;
    setToday(now);
    if (now >= 0) setDay(now);
  }, []);
  return (
    <section className="wrap today" aria-labelledby="today-title">
      <div className="today__side">
        <h2 id="today-title">{day === today ? "Classes today" : `Classes on ${DAYS[day]}`}</h2>
        <p>Mark a class with the star and it goes into your own week, kept on this device.</p>
        <Chips label="Day" value={day} onChange={setDay} options={DAYS.map((name, id) => ({ id, name }))} />
        <Link to="/timetable/" className="button button--line">
          Whole week
        </Link>
      </div>
      <ClassList classes={CLASSES.filter((item) => item.day === day)} saved={saved} onSave={toggle} />
    </section>
  );
}

function Exercises() {
  const [id, setId] = useState("deadlift");
  const [reps, setReps] = useState(5);
  const [weight, setWeight] = useState(80);
  const exercise = exerciseOf(id);
  return (
    <section className="try" aria-labelledby="try-title">
      <Court view="corner" />
      <div className="wrap try__row">
        <div className="try__list">
          <h2 id="try-title">See the lift before you load it</h2>
          <ul>
            {TRY.map((item) => (
              <li key={item}>
                <button type="button" aria-pressed={item === id} onClick={() => setId(item)}>
                  {exerciseOf(item).name}
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="try__figure">
          <Lifter key={id} id={id} playing weight={exercise.kit === "Barbell" ? 60 : 0} label={`Moving figure doing the ${exercise.name.toLowerCase()}`} />
        </div>
        <div className="try__text">
          <h3>{exercise.name}</h3>
          <p>{exercise.cue}</p>
          <p>
            {exercise.muscle}, {exercise.kit.toLowerCase()}. {EXERCISES.length} exercises like this are in the <Link to="/workouts/">workout builder</Link>, with sets, rests and a timer.
          </p>
          <div className="try__max">
            <h3>How heavy?</h3>
            <div>
              <Stepper small label="Best set" value={weight} onChange={setWeight} min={20} max={300} step={2.5} unit="kg" />
              <Stepper small label="Reps" value={reps} onChange={(value) => setReps(Math.round(value))} min={1} max={12} />
            </div>
            <p role="status">
              Your maximum is about <strong>{Math.round(oneRepMax(weight, reps).average)} kg</strong>. Train sets of eight with {show(roundTo(oneRepMax(weight, reps).average * 0.75, 2.5))} kg.
            </p>
            <Link to="/one-rep-max/">See the formulas and plates</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [lead, ...others] = POSTS;
  return (
    <>
      <SetStage>
        <h1>Plan your workout. Train with the timer.</h1>
        <p>Build a gym plan from moving exercises, follow the pace set by set, and find a class for the days between.</p>
        <p className="stage__buttons">
          <Link to="/workouts/" className="button button--main button--big">
            Build a workout
          </Link>
          <Link to="/timetable/" className="button button--line button--big">
            Timetable
          </Link>
        </p>
      </SetStage>
      <Today />
      <Exercises />
      <section className="people" aria-labelledby="people-title">
        <div className="wrap">
          <h2 id="people-title">Who teaches the classes</h2>
          <ul>
            {PEOPLE.map((person) => (
              <li key={person.name}>
                <img src={person.img} width={person.width} height={person.height} alt={person.alt} loading="lazy" />
                <div>
                  <h3>{person.name}</h3>
                  <p className="people__role">{person.role}</p>
                  <p>{person.text}</p>
                  <Link to={`/timetable/?trainer=${encodeURIComponent(person.name)}`}>Classes with {person.name.split(" ")[0]}</Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="wrap" aria-labelledby="plans-title">
        <h2 id="plans-title">Example memberships</h2>
        <Plans />
      </section>
      <section className="wrap reads" aria-labelledby="reads-title">
        <h2 id="reads-title">Before your next training</h2>
        <div className="reads__row">
          <Link to={`/blog/${lead.id}/`} className="reads__lead">
            <img src={lead.img} width={lead.width} height={lead.height} alt={lead.alt} loading="lazy" />
            <h3>{lead.title}</h3>
            <p>{lead.lead}</p>
          </Link>
          <ul>
            {others.map((post) => (
              <li key={post.id}>
                <Link to={`/blog/${post.id}/`}>
                  <h3>{post.title}</h3>
                  <p>{post.lead}</p>
                  <Icon name="arrow" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
