/* Questions about the gym and about the website. */
import { Link } from "react-router-dom";
import { gymFaq } from "../data/faq";
import { athletes } from "../data/athletes";
import Faq from "../ui/Faq";
import PageHead from "../ui/PageHead";

export default function FaqPage() {
  return (
    <>
      <PageHead title="Gym questions and answers" lead="About the first training, the classes, the example memberships and the website itself." athlete={athletes.curl} court="centre" />
      <section className="wrap split">
        <h2>Training here</h2>
        <Faq items={gymFaq.slice(0, 5)} />
      </section>
      <section className="wrap split">
        <h2>This website</h2>
        <Faq items={gymFaq.slice(5)} />
      </section>
      <section className="wrap split">
        <h2>More answers</h2>
        <div className="prose">
          <p>
            The <Link to="/workouts/">workout builder</Link>, the <Link to="/one-rep-max/">one-rep max calculator</Link> and the <Link to="/calories/">calorie calculator</Link> have their own questions at the end of the page. If something is missing, <Link to="/contact/">write to the author</Link>.
          </p>
        </div>
      </section>
    </>
  );
}
