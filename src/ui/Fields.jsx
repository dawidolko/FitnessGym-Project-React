/*
 * Form controls of the site: number stepper, segmented choice, select with its
 * own list, and chips. One size scale, one focus style, all usable by keyboard.
 */
import { useEffect, useId, useRef, useState } from "react";
import Icon from "./Icon";

export function Stepper({ label, value, onChange, min, max, step = 1, unit, small = false, hideLabel = false }) {
  const id = useId();
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);
  const set = (next) => onChange(Math.min(max, Math.max(min, Math.round(next / 0.25) * 0.25)));
  const commit = () => {
    const number = Number(text.replace(",", "."));
    if (text.trim() !== "" && Number.isFinite(number)) set(number);
    setText(String(value));
  };
  return (
    <div className={`stepper${small ? " stepper--small" : ""}`}>
      <label htmlFor={id} className={hideLabel ? "sr" : undefined}>
        {label}
      </label>
      <div className="stepper__box">
        <button type="button" aria-label={`${label}: less`} disabled={value <= min} onClick={() => set(value - step)}>
          <Icon name="minus" />
        </button>
        <input
          id={id}
          type="text"
          inputMode="decimal"
          autoComplete="off"
          value={text}
          onChange={(event) => setText(event.target.value)}
          onBlur={commit}
          onKeyDown={(event) => {
            if (event.key === "Enter") commit();
            if (event.key === "ArrowUp" || event.key === "ArrowDown") {
              event.preventDefault();
              set(value + (event.key === "ArrowUp" ? step : -step));
            }
          }}
          aria-describedby={unit ? `${id}-unit` : undefined}
        />
        {unit && (
          <span className="stepper__unit" id={`${id}-unit`}>
            {unit}
          </span>
        )}
        <button type="button" aria-label={`${label}: more`} disabled={value >= max} onClick={() => set(value + step)}>
          <Icon name="plus" />
        </button>
      </div>
    </div>
  );
}

export function Segmented({ label, value, options, onChange, hideLabel = false }) {
  const name = useId();
  return (
    <fieldset className="segmented">
      <legend className={hideLabel ? "sr" : undefined}>{label}</legend>
      <div className="segmented__box">
        {options.map((option) => (
          <label key={option.id}>
            <input type="radio" name={name} checked={value === option.id} onChange={() => onChange(option.id)} />
            <span>{option.name}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/* Select: a button that opens a listbox, after the ARIA select-only pattern. */
export function Select({ label, value, options, onChange }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef(null);
  const typed = useRef({ text: "", timer: 0 });
  const index = Math.max(0, options.findIndex((option) => option.id === value));

  useEffect(() => {
    if (!open) return undefined;
    const outside = (event) => !box.current?.contains(event.target) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  const show = (at = index) => {
    setActive(at);
    setOpen(true);
  };
  const choose = (at) => {
    setOpen(false);
    if (options[at].id !== value) onChange(options[at].id);
  };
  const key = (event) => {
    const last = options.length - 1;
    if (event.key === "Escape" && open) {
      event.stopPropagation();
      setOpen(false);
    } else if (event.key === "Tab") setOpen(false);
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (open) choose(active);
      else show();
    } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!open) show();
      else setActive(Math.min(last, Math.max(0, active + (event.key === "ArrowDown" ? 1 : -1))));
    } else if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      show(event.key === "Home" ? 0 : last);
    } else if (event.key.length === 1 && !event.metaKey && !event.ctrlKey) {
      window.clearTimeout(typed.current.timer);
      typed.current.text += event.key.toLowerCase();
      typed.current.timer = window.setTimeout(() => (typed.current.text = ""), 600);
      const hit = options.findIndex((option) => option.name.toLowerCase().startsWith(typed.current.text));
      if (hit >= 0) show(hit);
    }
  };

  return (
    <div className="select" ref={box}>
      <span className="select__label" id={`${id}-label`} onClick={() => document.getElementById(`${id}-button`)?.focus()}>
        {label}
      </span>
      <button
        type="button"
        id={`${id}-button`}
        className="select__button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label ${id}-value`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={key}
        onBlur={(event) => !box.current?.contains(event.relatedTarget) && setOpen(false)}>
        <span id={`${id}-value`}>{options[index].name}</span>
        <Icon name="down" />
      </button>
      <ul className="select__list" id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} hidden={!open} onPointerDown={(event) => event.preventDefault()}>
        {options.map((option, at) => (
          <li key={option.id} id={`${id}-${at}`} role="option" aria-selected={at === index} className={at === active ? "is-active" : undefined} onPointerMove={() => setActive(at)} onClick={() => choose(at)}>
            <span>
              {option.name}
              {option.text && <small>{option.text}</small>}
            </span>
            {at === index && <Icon name="check" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Chips({ label, value, options, onChange }) {
  return (
    <div className="chips" role="group" aria-label={label}>
      {options.map((option) => (
        <button type="button" key={option.id} className={`chip${option.tone ? ` chip--${option.tone}` : ""}`} aria-pressed={value === option.id} onClick={() => onChange(option.id)}>
          {option.name}
        </button>
      ))}
    </div>
  );
}
