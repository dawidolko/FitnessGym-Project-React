/* Page for addresses that do not exist. */
import { Link } from "react-router-dom";
import PageHead from "../ui/PageHead";
import { athletes } from "../data/athletes";

export default function NotFound() {
  return (
    <>
      <PageHead title="No page at this address" lead="The link may be old, or a letter is missing." athlete={athletes.deadlift} court="centre">
        <p className="page-head__buttons">
          <Link to="/" className="button button--main">
            Home page
          </Link>
          <Link to="/timetable/" className="button button--line">
            Timetable
          </Link>
        </p>
      </PageHead>
    </>
  );
}
