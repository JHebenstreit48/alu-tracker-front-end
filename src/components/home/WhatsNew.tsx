import { Link } from "react-router-dom";
import { homeNews } from "@/data/homeNews";

export default function WhatsNew() {
  return (
    <section className="home-panel home-news" aria-labelledby="home-news-title">
      <h2 id="home-news-title" className="home-panel__title">
        What's new
      </h2>

      <article className="home-news__card">
        <p className="home-news__date">{homeNews.date}</p>
        <h3 className="home-news__headline">{homeNews.headline}</h3>
        <p className="home-news__text">{homeNews.summary}</p>

        {homeNews.path && (
          <Link to={homeNews.path} className="home-news__link">
            {homeNews.linkText ?? "Learn more"} <span aria-hidden="true">→</span>
          </Link>
        )}
      </article>
    </section>
  );
}