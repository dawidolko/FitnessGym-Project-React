/* Footer of every page: links, what this site is, support and the install button. */
import { Link } from "react-router-dom";
import { Mark } from "./Header";
import SupportLinks from "./SupportLinks";
import Court from "./Court";

const COLUMNS = [
  ["Train", [["/workouts/", "Workout builder"], ["/one-rep-max/", "One-rep max"], ["/calories/", "Calories"], ["/timetable/", "Timetable"]]],
  ["The gym", [["/about/", "Hall and trainers"], ["/faq/", "Questions"], ["/contact/", "Contact"]]],
  ["Read and browse", [["/blog/", "Blog"], ["/shop/", "Example shop"], ["/cart/", "Cart"]]],
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <Court view="arc" />
      <div className="wrap">
        <div className="site-footer__top">
          <div className="site-footer__about">
            <p className="brand">
              <Mark />
              <span>FitnessGym</span>
            </p>
            <p>A demonstration gym. The hall, its classes and its prices are examples, the training tools are real and work on your device.</p>
            <SupportLinks />
          </div>
          <nav className="site-footer__links" aria-label="Footer">
            {COLUMNS.map(([title, links]) => (
              <div key={title}>
                <p className="site-footer__title">{title}</p>
                <ul>
                  {links.map(([to, name]) => (
                    <li key={to}>
                      <Link to={to}>{name}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <p className="site-footer__end">
          Made by <a href="https://dawidolko.pl">Dawid Olko</a>. Source code on <a href="https://github.com/dawidolko/FitnessGym-Project-React">GitHub</a>, MIT licence.
        </p>
      </div>
    </footer>
  );
}
