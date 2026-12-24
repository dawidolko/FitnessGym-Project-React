/* The week of classes as a grid, with filters, the visitor's own week and a printable view. */
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { clashes, CLASSES, DAYS, filterClasses, KINDS, PARTS, time, TRAINERS } from "../data/timetable";
import { useWeek } from "../lib/useWeek";
import { athletes } from "../data/athletes";
import { Chips, Select } from "../ui/Fields";
import ClassList from "../ui/ClassList";
import Icon from "../ui/Icon";
import PageHead from "../ui/PageHead";

const first = (name) => name.split(" ")[0];

function Card({ item, kept, onSave }) {
  return (
    <article className={`slot kind-${item.kind}${kept ? " is-kept" : ""}`}>
      <p className="slot__time">
        {time(item.start)} <span>to {time(item.start + item.minutes)}</span>
      </p>
      <h4>{item.name}</h4>
      <p>
        {first(item.trainer)}, {item.room}
      </p>
      <p>{item.level}</p>
      <button type="button" aria-pressed={kept} aria-label={`Keep ${item.name}, ${DAYS[item.day]} at ${time(item.start)}, in my week`} onClick={() => onSave(item.id)}>
        <Icon name="star" outline={!kept} />
      </button>
    </article>
  );
}

export default function Timetable() {
  const [params, setParams] = useSearchParams();
  const [saved, toggle, setSaved] = useWeek();
  const [day, setDay] = useState(0);
  const [today, setToday] = useState(-1);
  const kind = KINDS.some((item) => item.id === params.get("kind")) ? params.get("kind") : "";
  const part = PARTS.some((item) => item.id === params.get("part")) ? params.get("part") : "";
  const trainer = TRAINERS.includes(params.get("trainer")) ? params.get("trainer") : "";
  const mine = params.get("mine") === "1";

  useEffect(() => {
    const now = new Date().getDay() - 1;
    setToday(now);
    if (now >= 0) setDay(now);
  }, []);

  const set = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
  };
  const list = useMemo(() => filterClasses(CLASSES, { kind, part, trainer, saved: mine ? saved : null }), [kind, part, trainer, mine, saved]);
  const pairs = clashes(saved);
  const filtered = kind || part || trainer || mine;
  const minutes = CLASSES.filter((item) => saved.includes(item.id)).reduce((sum, item) => sum + item.minutes, 0);

  return (
    <>
      <PageHead title="Gym class timetable" lead="Twenty-two classes in an example week. Filter them, then mark the ones you like with a star to make your own week." athlete={athletes.dips} court="centre" />
      <div className="wrap week">
        <section className="week__filters" aria-label="Filters">
          <Chips label="Kind of class" value={kind} onChange={(value) => set("kind", value)} options={[{ id: "", name: "All classes" }, ...KINDS.map((item) => ({ ...item, tone: item.id }))]} />
          <Select label="Trainer" value={trainer} onChange={(value) => set("trainer", value)} options={[{ id: "", name: "Any trainer" }, ...TRAINERS.map((name) => ({ id: name, name }))]} />
          <Select label="Time of day" value={part} onChange={(value) => set("part", value)} options={[{ id: "", name: "Any time" }, ...PARTS]} />
          <button type="button" className="button button--line" aria-pressed={mine} onClick={() => set("mine", mine ? "" : "1")}>
            <Icon name="star" outline={!mine} />
            My week{saved.length > 0 && ` (${saved.length})`}
          </button>
        </section>
        <div className="week__state">
          <p role="status">
            {list.length === CLASSES.length ? "All 22 classes" : `${list.length} of ${CLASSES.length} classes`}
            {saved.length > 0 && `. Your week: ${saved.length} ${saved.length === 1 ? "class" : "classes"}, ${Math.floor(minutes / 60)} h ${minutes % 60} min`}
          </p>
          <div>
            {filtered && (
              <button type="button" className="button button--quiet" onClick={() => setParams({}, { replace: true })}>
                Clear filters
              </button>
            )}
            {saved.length > 0 && (
              <button type="button" className="button button--quiet" onClick={() => setSaved([])}>
                Empty my week
              </button>
            )}
            <button type="button" className="button button--quiet" onClick={() => window.print()}>
              <Icon name="print" />
              Print
            </button>
          </div>
        </div>
        {pairs.map(([a, b]) => (
          <p className="week__clash" key={a.id + b.id}>
            {a.name} and {b.name} overlap on {DAYS[a.day]}.
          </p>
        ))}
        <div className="week__tabs" role="group" aria-label="Day">
          {DAYS.map((name, index) => (
            <button type="button" key={name} aria-pressed={day === index} onClick={() => setDay(index)}>
              <span aria-hidden="true">{name.slice(0, 3)}</span>
              <span className="sr">{name}</span>
              <small aria-hidden="true">{list.filter((item) => item.day === index).length}</small>
            </button>
          ))}
        </div>
        <div className="week__phone">
          <h2>{DAYS[day]}</h2>
          {list.some((item) => item.day === day) ? <ClassList classes={list.filter((item) => item.day === day)} saved={saved} onSave={toggle} /> : <p className="week__none">No class on {DAYS[day]} with these filters.</p>}
        </div>
        {list.length ? (
          <div className="week__grid">
            {DAYS.map((name, index) => (
              <section key={name} className={today === index ? "is-today" : undefined} style={{ gridColumn: index + 1 }} aria-label={name}>
                <h2>
                  {name}
                  {today === index && <small>today</small>}
                </h2>
              </section>
            ))}
            {PARTS.map((span, row) =>
              DAYS.map((name, index) => {
                const items = filterClasses(
                  list.filter((item) => item.day === index),
                  { part: span.id },
                );
                return (
                  <div key={name + span.id} className={`week__cell${today === index ? " is-today" : ""}`} style={{ gridColumn: index + 1, gridRow: row + 2 }}>
                    <h3 className={index === 0 ? "week__part" : "sr"}>{index === 0 ? span.name : `${name}, ${span.name.toLowerCase()}`}</h3>
                    {items.map((item) => (
                      <Card key={item.id} item={item} kept={saved.includes(item.id)} onSave={toggle} />
                    ))}
                  </div>
                );
              }),
            )}
          </div>
        ) : (
          <p className="week__none week__none--grid">{mine && !saved.length ? "Your week is empty. Mark a class with the star first." : "No class fits these filters."}</p>
        )}
      </div>
      <section className="wrap split">
        <h2>Choosing classes that fit together</h2>
        <div className="prose">
          <p>
            Two strength classes and one conditioning class make a good first week. Leave a day between Squat and press and Deadlift day, because both load the legs and the back.
          </p>
          <p>
            Mobility fits anywhere, also on the evening of a hard day. Boxing technique and Boxing for everyone need no experience; Boxing rounds does.
          </p>
          <p>The trainers and times are examples made for this demonstration. Your week stays in this browser.</p>
        </div>
      </section>
    </>
  );
}
