import { Link } from "react-router-dom";
import { homeQuickLinks } from "@/data/homeQuickLinks";

export default function QuickStart() {
  return (
    <section className="home-panel home-quick" aria-labelledby="home-quick-title">
      <h2 id="home-quick-title" className="home-panel__title">
        Quick start
      </h2>

      <ul className="home-quick__list">
        {homeQuickLinks.map((link) => (
          <li key={link.title}>
            <Link
              to={link.path}
              className={`home-quick__link${link.highlight ? " home-quick__link--highlight" : ""}`}
            >
              {link.badge && <span className="home-quick__badge">{link.badge}</span>}
              <span className="home-quick__name">
                {link.title} <span aria-hidden="true">→</span>
              </span>
              <span className="home-quick__desc">{link.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}