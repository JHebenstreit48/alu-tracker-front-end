import type { Brand } from '@/types/Brands';

interface BrandDetailsListProps {
  brand: Brand;
}

export default function BrandDetailsList({ brand }: BrandDetailsListProps) {
  const facts = [
    { label: 'Country', value: brand.country.join(', ') },
    { label: 'Established', value: brand.established ? String(brand.established) : '' },
    { label: 'Headquarters', value: brand.headquarters ?? '' },
    { label: 'Primary Market', value: brand.primaryMarket ?? '' },
  ].filter((fact) => fact.value);

  return (
    <dl className="brand-facts">
      {facts.map((fact) => (
        <div key={fact.label} className="brand-facts__item">
          <dt>{fact.label}</dt>
          <dd>{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}