/*
 * Header of every page: name, entries with two wide menus, support, theme and
 * the main button. On a phone the entries move into a full-height sheet.
 */
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import Icon from "./Icon";
import NavSupport, { NavSupportMenu } from "./NavSupport";
import { athletes } from "../data/athletes";
import { useCart } from "../lib/cart";
import dumbbells from "../assets/blog3.webp";
import hall from "../assets/bgc7.webp";
import mat from "../assets/blog4.webp";

const GROUPS = [
  {
    id: "train",
    name: "Train",
    items: [
      { to: "/workouts/", name: "Workout builder", text: "Put a plan together, then follow the timer", img: athletes.trx.src, cut: true },
      { to: "/one-rep-max/", name: "One-rep max", text: "Three formulas and the plates to load", img: athletes.deadlift.src, cut: true },
      { to: "/calories/", name: "Calories", text: "Your daily need, step by step", img: athletes.cable.src, cut: true },
    ],
  },
  {
    id: "gym",
    name: "The gym",
    items: [
      { to: "/about/", name: "Hall and trainers", text: "Four rooms and three people who coach", img: hall },
      { to: "/faq/", name: "Questions", text: "Starting, plans, classes, this website", img: mat },
      { to: "/contact/", name: "Contact", text: "Who made this and where to write", img: dumbbells },
    ],
  },
];
const LINKS = [
  { to: "/timetable/", name: "Timetable" },
  { to: "/blog/", name: "Blog" },
  { to: "/shop/", name: "Shop" },
];

export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 40 32" aria-hidden="true" focusable="false">
      <path className="mark__bar" d="M0 14h40v4H0z" />
      <path className="mark__big" d="M8 2h7v28H8zM25 2h7v28h-7z" />
      <path className="mark__small" d="M2 7h5v18H2zM33 7h5v18h-5z" />
    </svg>
  );
}

function Theme() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.getAttribute("data-theme") === "dark"), []);
  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute("data-theme", next ? "dark" : "light");
    try {
      localStorage.setItem("fitnessgym-theme", next ? "dark" : "light");
    } catch {
      /* The choice then lasts for this visit. */
    }
  };
  return (
    <button type="button" className="icon-button" onClick={toggle} aria-label={dark ? "Use the light theme" : "Use the dark theme"} title={dark ? "Light theme" : "Dark theme"}>
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="12" cy="12" r="8" />
        <path className="icon__half" d="M12 4a8 8 0 0 1 0 16z" />
      </svg>
    </button>
  );
}

function Group({ group, open, setOpen, pathname }) {
  const timer = useRef(0);
  const button = useRef(null);
  const hovers = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const later = (value) => {
    if (!hovers()) return;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen((now) => (value ? group.id : now === group.id ? "" : now)), value ? 90 : 180);
  };
  useEffect(() => () => window.clearTimeout(timer.current), []);
  return (
    <div
      className="nav__group"
      onMouseEnter={() => later(true)}
      onMouseLeave={() => later(false)}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen("");
          button.current.focus();
        }
      }}
      onBlur={(event) => event.relatedTarget && !event.currentTarget.contains(event.relatedTarget) && setOpen("")}>
      <button ref={button} type="button" className={`nav__link${group.items.some((item) => pathname.startsWith(item.to.slice(0, -1))) ? " is-here" : ""}`} aria-expanded={open} aria-controls={`menu-${group.id}`} onClick={() => setOpen(open ? "" : group.id)}>
        {group.name}
        <Icon name="down" />
      </button>
      <div className="menu" id={`menu-${group.id}`} hidden={!open}>
        <ul className="wrap menu__list">
          {group.items.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} className="menu__item" onClick={() => setOpen("")}>
                <span className={`menu__picture${item.cut ? " menu__picture--cut" : ""}`}>
                  <img src={item.img} alt="" loading="lazy" />
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <small>{item.text}</small>
                </span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const { count } = useCart();
  const [open, setOpen] = useState("");
  const sheet = useRef(null);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setOpen("");
    sheet.current?.close?.();
  }, [pathname]);
  const show = () => {
    sheet.current.showModal();
    setSheetOpen(true);
  };

  return (
    <header className="site-header">
      <div className="wrap site-header__row">
        <Link to="/" className="brand" aria-label="FitnessGym, home page">
          <Mark />
          <span>FitnessGym</span>
        </Link>
        <nav className="nav" aria-label="Main">
          <Group group={GROUPS[0]} open={open === "train"} setOpen={setOpen} pathname={pathname} />
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className="nav__link">
              {link.name}
            </NavLink>
          ))}
          <Group group={GROUPS[1]} open={open === "gym"} setOpen={setOpen} pathname={pathname} />
        </nav>
        <div className="site-header__end">
          {count > 0 && (
            <Link to="/cart/" className="icon-button site-header__cart" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
              <Icon name="cart" />
              <span>{count}</span>
            </Link>
          )}
          <NavSupport />
          <Theme />
          <Link to="/workouts/" className="button button--main site-header__main">
            Build a workout
          </Link>
          <button type="button" className="icon-button site-header__menu" aria-label="Open the menu" aria-haspopup="dialog" aria-expanded={sheetOpen} onClick={show}>
            <Icon name="menu" />
          </button>
        </div>
      </div>
      <dialog className="sheet" ref={sheet} aria-label="Menu" onClose={() => setSheetOpen(false)}>
        <div className="sheet__top">
          <span className="brand">
            <Mark />
            <span>FitnessGym</span>
          </span>
          <button type="button" className="icon-button" aria-label="Close the menu" onClick={() => sheet.current.close()}>
            <Icon name="close" />
          </button>
        </div>
        <nav aria-label="Menu" onClick={(event) => event.target.closest("a") && sheet.current.close()}>
          <ul className="sheet__tools">
            {GROUPS[0].items.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="menu__item">
                  <span className="menu__picture menu__picture--cut">
                    <img src={item.img} alt="" loading="lazy" />
                  </span>
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.text}</small>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
          <ul className="sheet__links">
            {[...LINKS, ...GROUPS[1].items].map((item) => (
              <li key={item.to}>
                <NavLink to={item.to}>{item.name}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <NavSupportMenu />
      </dialog>
    </header>
  );
}
