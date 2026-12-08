import type { Brand } from '@/types/Brands';

interface BrandResourcesListProps {
  resources: NonNullable<Brand['resources']>;
}

export default function BrandResourcesList({ resources }: BrandResourcesListProps) {
  if (resources.length === 0) return null;

  return (
    <section className="brand-resources" aria-labelledby="brand-resources-title">
      <h2 id="brand-resources-title" className="brand-resources__title">
        Learn more
      </h2>

      <ul className="brand-resources__list">
        {resources.map((res, idx) => (
          <li key={`${res.url}-${idx}`}>
            <a
              className="brand-resources__link"
              href={res.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {res.text}
              <span aria-hidden="true">↗</span>
              <span className="brand-resources__sr"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}