import { Link } from 'react-router-dom';

import BrandLogo from '@/components/Brands/Shared/BrandLogo';
import type { BrandsByLetter } from '@/types/Brands';

interface BrandGroupedListProps {
  grouped: BrandsByLetter;
}

export default function BrandGroupedList({ grouped }: BrandGroupedListProps) {
  const letters = Object.keys(grouped).sort();

  if (letters.length === 0) {
    return <div className="error-message">No brands match your filters.</div>;
  }

  return (
    <>
      {letters.map((letter) => {
        const brands = grouped[letter];
        const headingId = `brand-letter-${letter}`;

        return (
          <section
            key={letter}
            className="brand-letter-section"
            data-letter={letter}
            aria-labelledby={headingId}
          >
            <h2 id={headingId} className="brand-letter-heading">
              <span className="brand-letter-heading__letter">{letter}</span>
              <span className="brand-letter-heading__count">
                {brands.length} {brands.length === 1 ? 'brand' : 'brands'}
              </span>
            </h2>

            <ul className="brand-grid">
              {brands.map((brand) => (
                <li key={brand.slug}>
                  <Link to={`/brands/${brand.slug}`} className="brand-list-link">
                    <BrandLogo logo={brand.logo} name={brand.brand} slug={brand.slug} />
                    <span className="brand-list-text">
                      <span className="brand-list-name">{brand.brand}</span>
                      <span className="brand-list-country">
                        {brand.country.length > 0 ? brand.country.join(', ') : 'Unknown'}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </>
  );
}