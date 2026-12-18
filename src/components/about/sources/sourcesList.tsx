import { sourcesCatalog } from "@/data/sources/sourcesCatalog";

export default function SourcesList() {
  return (
    <div className="aboutSection SourcesPage__catalog">
      <h2>Main sources</h2>
      <ul className="SourcesPage__list">
        {sourcesCatalog.map((s) => (
          <li key={s.key} className="SourcesPage__listItem">
            <div className="SourcesPage__listHeading">
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ) : (
                <span>{s.label}</span>
              )}
            </div>
            <div className="SourcesPage__listText">{s.description}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}