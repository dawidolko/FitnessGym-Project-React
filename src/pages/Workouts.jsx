/*
 * Workout builder: a library with moving figures, a plan with sets, weights and
 * rests, plans kept on the device, a sheet to print and the training timer.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { change, clock, exerciseOf, EXERCISES, fromLink, fromTemplate, KITS, LIMITS, makeItem, MAX_ITEMS, move, MUSCLES, readPlan, TEMPLATES, toLink, totals } from "../lib/workout";
import { show } from "../lib/strength";
import { useStored } from "../lib/useStored";
import { athletes } from "../data/athletes";
import { workoutFaq } from "../data/faq";
import { Chips, Select, Stepper } from "../ui/Fields";
import Barbell from "../ui/Barbell";
import Faq from "../ui/Faq";
import Icon from "../ui/Icon";
import Lifter from "../ui/Lifter";
import PageHead from "../ui/PageHead";
import Player, { planLine } from "../ui/Player";

const ALL = [{ id: "", name: "All" }];
const readPlans = (value) => (Array.isArray(value) ? value.map((item) => ({ ...readPlan(item), id: String(item?.id) })).filter((item) => item.items) : null);
const readLog = (value) => (Array.isArray(value) ? value.filter((item) => item && typeof item.name === "string" && !Number.isNaN(Date.parse(item.date))).slice(0, 20) : null);

function Row({ item, index, last, update, onMove, onRemove }) {
  const exercise = exerciseOf(item.id);
  const [seen, setSeen] = useState(false);
  const set = (field) => (value) => update(item.key, field, value);
  return (
    <li className="plan__row">
      <div className="plan__figure" onMouseEnter={() => setSeen(true)} onMouseLeave={() => setSeen(false)}>
        <Lifter id={item.id} weight={item.weight} playing={seen} />
      </div>
      <div className="plan__name">
        <h3>{exercise.name}</h3>
        <p>
          {exercise.muscle}, {exercise.kit.toLowerCase()}
        </p>
      </div>
      <div className="plan__fields">
        <Stepper small label="Sets" value={item.sets} onChange={set("sets")} min={LIMITS.sets[0]} max={LIMITS.sets[1]} />
        {item.reps ? (
          <Stepper small label="Reps" value={item.reps} onChange={set("reps")} min={LIMITS.reps[0]} max={LIMITS.reps[1]} />
        ) : (
          <Stepper small label="Hold" value={item.seconds} onChange={set("seconds")} min={LIMITS.seconds[0]} max={LIMITS.seconds[1]} step={5} unit="s" />
        )}
        <Stepper small label="Weight" value={item.weight} onChange={set("weight")} min={0} max={LIMITS.weight[1]} step={2.5} unit="kg" />
        <Stepper small label="Rest" value={item.rest} onChange={set("rest")} min={0} max={LIMITS.rest[1]} step={15} unit="s" />
      </div>
      <div className="plan__buttons">
        <button type="button" className="icon-button" disabled={index === 0} aria-label={`Move ${exercise.name} up`} onClick={() => onMove(item.key, -1)}>
          <Icon name="up" />
        </button>
        <button type="button" className="icon-button" disabled={last} aria-label={`Move ${exercise.name} down`} onClick={() => onMove(item.key, 1)}>
          <Icon name="down" />
        </button>
        <button type="button" className="icon-button" aria-label={`Remove ${exercise.name}`} onClick={() => onRemove(item.key)}>
          <Icon name="trash" />
        </button>
      </div>
    </li>
  );
}

function Library({ onAdd, full }) {
  const [muscle, setMuscle] = useState("");
  const [kit, setKit] = useState("");
  const [active, setActive] = useState("");
  const list = EXERCISES.filter((item) => (!muscle || item.muscle === muscle) && (!kit || item.kit === kit));
  return (
    <section className="library" id="library" aria-labelledby="library-title">
      <h2 id="library-title">Exercises</h2>
      <Chips label="Muscle group" value={muscle} onChange={setMuscle} options={[...ALL, ...MUSCLES.map((name) => ({ id: name, name }))]} />
      <Select label="Equipment" value={kit} onChange={setKit} options={[{ id: "", name: "Any equipment" }, ...KITS.map((name) => ({ id: name, name }))]} />
      {list.length === 0 && <p className="library__none">Nothing for {muscle.toLowerCase()} with this equipment. Try any equipment.</p>}
      <ul className="library__list">
        {list.map((item) => (
          <li key={item.id} onMouseEnter={() => setActive(item.id)} onMouseLeave={() => setActive("")}>
            <div className="library__figure">
              <Lifter id={item.id} playing={active === item.id} />
            </div>
            <div>
              <h3>{item.name}</h3>
              <p>{item.cue}</p>
            </div>
            <button type="button" className="button button--quiet" disabled={full} onFocus={() => setActive(item.id)} onBlur={() => setActive("")} onClick={() => onAdd(item.id)}>
              <Icon name="plus" />
              Add<span className="sr"> {item.name}</span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function PrintSheet({ plan }) {
  return (
    <div className="print-sheet" aria-hidden="true">
      <p className="print-sheet__title">{plan.name}</p>
      <p>{planLine(plan)}. Date: ____________________</p>
      <table>
        <thead>
          <tr>
            <th>Exercise</th>
            <th>Goal</th>
            <th>Rest</th>
            <th>Weight and reps done, set by set</th>
          </tr>
        </thead>
        <tbody>
          {plan.items.map((item) => (
            <tr key={item.key}>
              <td>
                <strong>{exerciseOf(item.id).name}</strong>
                <small>{exerciseOf(item.id).cue}</small>
              </td>
              <td>
                {item.sets} × {item.reps || `${item.seconds} s`}
                {item.weight > 0 && ` with ${show(item.weight)} kg`}
              </td>
              <td>{clock(item.rest)}</td>
              <td>
                <span className="print-sheet__boxes">
                  {Array.from({ length: item.sets }, (_, index) => (
                    <i key={index} />
                  ))}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Made with the workout builder on fitnessgym.dawidolko.pl</p>
    </div>
  );
}

export default function Workouts() {
  const { search } = useLocation();
  const navigate = useNavigate();
  const [plan, setPlan] = useStored("fitnessgym-plan", () => fromTemplate("full-body"), readPlan);
  const [plans, setPlans] = useStored("fitnessgym-plans", [], readPlans);
  const [log, setLog] = useStored("fitnessgym-log", [], readLog);
  const [training, setTraining] = useState(false);
  const [note, setNote] = useState("");
  const sum = useMemo(() => totals(plan), [plan]);
  const full = plan.items.length >= MAX_ITEMS;
  const heaviest = plan.items.filter((item) => exerciseOf(item.id).kit === "Barbell").sort((a, b) => b.weight - a.weight)[0];

  useEffect(() => {
    const shared = fromLink(search);
    const template = new URLSearchParams(search).get("template");
    if (shared) setPlan(shared);
    else if (template) setPlan(fromTemplate(template));
    if (shared || template) navigate("/workouts/", { replace: true });
  }, [search, setPlan, navigate]);
  useEffect(() => {
    if (!note) return undefined;
    const timer = window.setTimeout(() => setNote(""), 4000);
    return () => window.clearTimeout(timer);
  }, [note]);

  const update = useCallback((key, field, value) => setPlan((old) => change(old, key, field, value)), [setPlan]);
  const reorder = useCallback((key, by) => setPlan((old) => move(old, key, by)), [setPlan]);
  const remove = (key) => setPlan((old) => ({ ...old, items: old.items.filter((item) => item.key !== key) }));
  const add = (id) => {
    setPlan((old) => ({ ...old, items: [...old.items, makeItem(id)] }));
    setNote(`${exerciseOf(id).name} added to the plan`);
  };
  const save = () => {
    const name = plan.name.trim() || "My workout";
    setPlans((old) => [{ ...plan, name, id: name.toLowerCase() }, ...old.filter((item) => item.id !== name.toLowerCase())].slice(0, 20));
    setNote(`"${name}" is saved on this device`);
  };
  const copy = async () => {
    const link = `${window.location.origin}/workouts/?${toLink(plan)}`;
    try {
      await navigator.clipboard.writeText(link);
      setNote("Link to this plan copied");
    } catch {
      window.prompt("Copy the link to this plan", link);
    }
  };
  const actions = (className) => (
    <div className={className}>
      <button type="button" className="button button--line" disabled={!plan.items.length} onClick={save}>
        <Icon name="check" />
        Save
      </button>
      <button type="button" className="button button--line" disabled={!plan.items.length} onClick={() => window.print()}>
        <Icon name="print" />
        Print
      </button>
      <button type="button" className="button button--line" disabled={!plan.items.length} onClick={copy}>
        <Icon name="link" />
        Copy link
      </button>
    </div>
  );
  const finish = useCallback((entry) => entry.sets > 0 && setLog((old) => [entry, ...old].slice(0, 20)), [setLog]);

  return (
    <>
      <PageHead title="Workout builder with a timer" lead="Pick exercises, set the weights and the rest, then press start. The figure shows the pace and counts with you." athlete={athletes.trx} court="key" />
      <div className="wrap builder">
        <div className="builder__plan">
          <section className="plan" aria-labelledby="plan-title">
            <div className="plan__head">
              <h2 id="plan-title">Your plan</h2>
              <div className="field">
                <label htmlFor="plan-name">Name</label>
                <input id="plan-name" type="text" maxLength={60} value={plan.name} onChange={(event) => setPlan({ ...plan, name: event.target.value })} />
              </div>
              <Select label="Start from" value="" onChange={(id) => id && setPlan(fromTemplate(id))} options={[{ id: "", name: "A ready plan" }, ...TEMPLATES]} />
            </div>
            {plan.items.length ? (
              <ol className="plan__rows">
                {plan.items.map((item, index) => (
                  <Row key={item.key} item={item} index={index} last={index === plan.items.length - 1} update={update} onMove={reorder} onRemove={remove} />
                ))}
              </ol>
            ) : (
              <p className="plan__empty">The plan is empty. Add an exercise from the list or start from a ready plan.</p>
            )}
            <a className="button button--line plan__add" href="#library" onClick={(event) => { event.preventDefault(); document.getElementById("library").scrollIntoView(); }}>
              <Icon name="plus" />
              Add an exercise
            </a>
            {actions("plan__actions")}
            {full && <p className="note">Twelve exercises are the most a plan can hold. That is already a long day.</p>}
          </section>
          <section className="totals" aria-labelledby="totals-title">
            <h2 id="totals-title" className="sr">
              Totals and start
            </h2>
            <dl className="totals__numbers">
              <div>
                <dt>Time</dt>
                <dd>
                  {Math.round(sum.seconds / 60)} <small>min</small>
                </dd>
              </div>
              <div>
                <dt>Sets</dt>
                <dd>{sum.sets}</dd>
              </div>
              <div>
                <dt>Weight moved</dt>
                <dd>
                  {show(sum.volume)} <small>kg</small>
                </dd>
              </div>
            </dl>
            <button type="button" className="button button--main button--big" disabled={!plan.items.length} onClick={() => setTraining(true)}>
              <Icon name="play" />
              Start training
            </button>
            {actions("totals__buttons")}
            <p className="totals__note" role="status">
              {note}
            </p>
          </section>
          <section className="spread" aria-labelledby="spread-title">
            <h2 id="spread-title">Sets for each muscle group</h2>
            <ul>
              {sum.muscles.map((item) => (
                <li key={item.name}>
                  <span>{item.name}</span>
                  <span className="spread__bar" aria-hidden="true">
                    {Array.from({ length: item.sets }, (_, index) => (
                      <i key={index} />
                    ))}
                  </span>
                  <strong>{item.sets}</strong>
                </li>
              ))}
            </ul>
            {heaviest && (
              <div className="spread__load">
                <h3>
                  Heaviest bar: {show(heaviest.weight)} kg, {exerciseOf(heaviest.id).name.toLowerCase()}
                </h3>
                <Barbell weight={heaviest.weight} />
              </div>
            )}
          </section>
          {(plans.length > 0 || log.length > 0) && (
            <section className="saved" aria-labelledby="saved-title">
              <h2 id="saved-title">Kept on this device</h2>
              {plans.length > 0 && (
                <ul className="saved__plans">
                  {plans.map((item) => (
                    <li key={item.id}>
                      <div>
                        <h3>{item.name}</h3>
                        <p>{planLine(item)}</p>
                      </div>
                      <button type="button" className="button button--quiet" onClick={() => setPlan(readPlan(item))}>
                        Open<span className="sr"> {item.name}</span>
                      </button>
                      <button type="button" className="icon-button" aria-label={`Delete ${item.name}`} onClick={() => setPlans((old) => old.filter((other) => other.id !== item.id))}>
                        <Icon name="trash" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {log.length > 0 && (
                <>
                  <h3>Last trainings</h3>
                  <ul className="saved__log">
                    {log.slice(0, 5).map((item) => (
                      <li key={item.date}>
                        <time dateTime={item.date}>{new Date(item.date).toLocaleDateString("en-GB", { day: "numeric", month: "long" })}</time>
                        <span>{item.name}</span>
                        <span>
                          {item.sets} {item.sets === 1 ? "set" : "sets"}, {show(item.volume || 0)} kg
                        </span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </section>
          )}
        </div>
        <Library onAdd={add} full={full} />
      </div>
      <section className="wrap split">
        <h2>How to use it</h2>
        <div className="prose">
          <p>
            A plan is a list of exercises with sets, repetitions, a weight and a rest. The time under the plan is counted from the pace of each lift, for example about four seconds for one squat, plus every rest. Warm-up sets are not in it, so leave ten minutes for them.
          </p>
          <p>
            In the timer the figure moves at that pace. Follow it, or press <strong>Set done</strong> when you finish earlier. The rest starts by itself, three short sounds tell you the next set is close, and you can add 15 seconds when you need them.
          </p>
          <p>
            Not sure how heavy to go? Work out your <Link to="/one-rep-max/">one-rep max</Link> first and take 70 to 75 per cent of it for sets of eight.
          </p>
        </div>
      </section>
      <section className="wrap split">
        <h2>Questions about the builder</h2>
        <Faq items={workoutFaq} />
      </section>
      <PrintSheet plan={plan} />
      {training && <Player plan={plan} onClose={() => setTraining(false)} onFinish={finish} />}
    </>
  );
}
