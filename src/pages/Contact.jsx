/* Contact: whom to write to, and why there is no address of a gym here. */
import { Link } from "react-router-dom";
import { athletes } from "../data/athletes";
import PageHead from "../ui/PageHead";
import Icon from "../ui/Icon";

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" lead="There is no reception to call. FitnessGym is a demonstration, but the person who made it does answer." athlete={athletes.trx} court="arc" />
      <div className="wrap contact">
        <a className="contact__way" href="https://dawidolko.pl">
          <h2>Write to the author</h2>
          <p>Dawid Olko, Fullstack / AI Developer. The contact form is on dawidolko.pl.</p>
          <Icon name="arrow" />
        </a>
        <a className="contact__way" href="https://github.com/dawidolko/FitnessGym-Project-React/issues">
          <h2>Report a bug or an idea</h2>
          <p>Open an issue on GitHub. Please add the page and the browser you used.</p>
          <Icon name="arrow" />
        </a>
      </div>
      <section className="wrap split">
        <h2>Looking for a gym?</h2>
        <div className="prose">
          <p>An address, a phone number or a map would send people to a place that does not exist, so this page has none. In a real project this is where they would be, together with opening hours and a form.</p>
          <p>
            What does work without any gym: <Link to="/workouts/?template=home">the plan for training at home</Link> with its timer. Before you sign up somewhere, <Link to="/blog/5/">these questions for a trainer</Link> are worth taking along.
          </p>
        </div>
      </section>
    </>
  );
}
