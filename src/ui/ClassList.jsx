/* Classes of one day as rows with the time in front. */
import { KINDS, time } from "../data/timetable";
import Icon from "./Icon";

export default function ClassList({ classes, saved, onSave }) {
  return (
    <ul className="classes">
      {classes.map((item) => {
        const kept = saved.includes(item.id);
        return (
          <li key={item.id} className={`classes__item kind-${item.kind}`}>
            <time>{time(item.start)}</time>
            <div>
              <h3>{item.name}</h3>
              <p>
                {item.minutes} min, {item.trainer}, {item.room}
              </p>
            </div>
            <p className="classes__tags">
              <span>{KINDS.find((kind) => kind.id === item.kind).name}</span>
              <span>{item.level}</span>
            </p>
            <button type="button" className="icon-button" aria-pressed={kept} aria-label={`Keep ${item.name} at ${time(item.start)} in my week`} onClick={() => onSave(item.id)}>
              <Icon name="star" outline={!kept} />
            </button>
          </li>
        );
      })}
    </ul>
  );
}
