/*
 * Navbar support entry: a heart button that opens a small panel with the
 * GitHub Sponsors and Buy Coffee links. It opens on hover (150 ms delay, only
 * where the device really hovers), on keyboard focus and on click or tap;
 * Esc, an outside click or moving focus away closes it. NavSupportMenu is
 * the same pair as full-width buttons for the phone menu.
 */
import { useEffect, useId, useRef, useState } from "react";
import "./NavSupport.css";
const T = {
  label: "Support",
  lead: "Like it? Support development",
  gh: "monthly or one-time",
  bc: "one-time tip in PLN",
  newTab: "(opens in a new tab)",
};
const sponsorsUrl = "https://github.com/sponsors/dawidolko";
const coffeeUrl = "https://buycoffee.to/dawidolko";

function Options({ t }) {
  return (
    <>
      <a className="nsup__opt" href={sponsorsUrl} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M8 0c4.42 0 8 3.58 8 8a8.013 8.013 0 0 1-5.45 7.59c-.4.08-.55-.17-.55-.38 0-.27.01-1.13.01-2.2 0-.75-.25-1.23-.54-1.48 1.78-.2 3.65-.88 3.65-3.95 0-.88-.31-1.59-.82-2.15.08-.2.36-1.02-.08-2.12 0 0-.67-.22-2.2.82-.64-.18-1.32-.27-2-.27-.68 0-1.36.09-2 .27-1.53-1.03-2.2-.82-2.2-.82-.44 1.1-.16 1.92-.08 2.12-.51.56-.82 1.28-.82 2.15 0 3.06 1.86 3.75 3.64 3.95-.23.2-.44.55-.51 1.07-.46.21-1.61.55-2.33-.66-.15-.24-.6-.83-1.23-.82-.67.01-.27.38.01.53.34.19.73.9.82 1.13.16.45.68 1.31 2.69.94 0 .67.01 1.3.01 1.49 0 .21-.15.45-.55.38A7.995 7.995 0 0 1 0 8c0-4.42 3.58-8 8-8Z" />
        </svg>
        <span>
          <strong>GitHub Sponsors</strong>
          <small>{t.gh}</small>
        </span>
        <span className="nsup__sr">{t.newTab}</span>
      </a>
      <a className="nsup__opt" href={coffeeUrl} target="_blank" rel="noopener noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 2v2M14 2v2M6 2v2" />
          <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
        </svg>
        <span>
          <strong>Buy Coffee</strong>
          <small>{t.bc}</small>
        </span>
        <span className="nsup__sr">{t.newTab}</span>
      </a>
    </>
  );
}

export function NavSupportMenu({ text = T }) {
  return (
    <div className="nsup-menu" role="group" aria-label={text.label}>
      <p className="nsup__lead">{text.lead}</p>
      <Options t={text} />
    </div>
  );
}

export default function NavSupport({ text = T }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);
  const timer = useRef(undefined);
  const byHover = useRef(false);
  const panelId = useId();

  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (event) => {
      if (root.current && !root.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("click", onDown);
    return () => document.removeEventListener("click", onDown);
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const close = (focusBack) => {
    byHover.current = false;
    setOpen(false);
    if (focusBack) button.current?.focus();
  };

  return (
    <div
      className="nsup"
      ref={root}
      onMouseEnter={() => {
        if (!canHover()) return;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => {
          if (!open) {
            byHover.current = true;
            setOpen(true);
          }
        }, 150);
      }}
      onMouseLeave={() => {
        if (!canHover()) return;
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => {
          if (byHover.current && !root.current?.contains(document.activeElement)) close();
        }, 150);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          close(true);
        }
      }}
      onBlur={(event) => {
        if (event.relatedTarget && !root.current?.contains(event.relatedTarget)) close();
      }}>
      <button
        ref={button}
        type="button"
        className="nsup__btn"
        aria-expanded={open}
        aria-controls={panelId}
        title={text.label}
        onFocus={(event) => {
          if (event.currentTarget.matches(":focus-visible") && !open) setOpen(true);
        }}
        onClick={() => {
          if (open && byHover.current) {
            byHover.current = false;
            return;
          }
          byHover.current = false;
          setOpen(!open);
        }}>
        <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path fill="currentColor" d="M7.655 14.916v-.001h-.002l-.006-.003-.018-.01a22.066 22.066 0 0 1-3.744-2.584C2.045 10.731 0 8.35 0 5.5 0 2.836 2.086 1 4.25 1 5.797 1 7.153 1.802 8 3.02 8.847 1.802 10.203 1 11.75 1 13.914 1 16 2.836 16 5.5c0 2.85-2.044 5.231-3.886 6.818a22.094 22.094 0 0 1-3.433 2.414 7.152 7.152 0 0 1-.31.17l-.018.01-.008.004a.75.75 0 0 1-.69 0Z" />
        </svg>
        <span className="nsup__label">{text.label}</span>
      </button>
      <div className="nsup__panel" id={panelId} hidden={!open}>
        <p className="nsup__lead">{text.lead}</p>
        <Options t={text} />
      </div>
    </div>
  );
}
