/* Top of every inner page: the hall floor, the way back, the title and an athlete standing on the edge. */
import { Link } from "react-router-dom";
import Court from "./Court";

export default function PageHead({ title, lead, trail = [], athlete, court = "key", children }) {
  return (
    <header className={`page-head${athlete ? " page-head--athlete" : ""}`}>
      <Court view={court} />
      <div className="wrap page-head__row">
        <div className="page-head__text">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            {trail.map(([to, name]) => (
              <span key={to}>
                <i aria-hidden="true">/</i> <Link to={to}>{name}</Link>
              </span>
            ))}
          </nav>
          <h1>{title}</h1>
          {lead && <p className="page-head__lead">{lead}</p>}
          {children}
        </div>
        {athlete && <img className="page-head__athlete" src={athlete.src} width={athlete.width} height={athlete.height} alt={athlete.alt} fetchpriority="high" />}
      </div>
    </header>
  );
}
