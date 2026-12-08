import BrandLogo from '@/components/Brands/Shared/BrandLogo';
import BrandDetailsList from '@/components/Brands/BrandInformation/BrandDetailsList';
import type { Brand } from '@/types/Brands';

interface BrandHeroProps {
  brand: Brand;
}

export default function BrandHero({ brand }: BrandHeroProps) {
  return (
    <>
      <header className="brand-card__header">
        <BrandLogo logo={brand.logo} name={brand.brand} slug={brand.slug} size="large" />

        <div className="brand-card__title">
          <h1 className="brand-name">{brand.brand}</h1>
          <BrandDetailsList brand={brand} />
        </div>
      </header>

      <p className="brand-description">{brand.description}</p>
    </>
  );
}