import { useParams, useNavigate } from 'react-router-dom';

import { useBrandBySlug } from '@/hooks/Brands/useBrandsBySlug';

import Header from '@/components/Shared/header/Header';
import PageTab from '@/components/Shared/Navigation/PageTab';
import BrandHero from '@/components/Brands/BrandInformation/BrandHero';
import BrandResourcesList from '@/components/Brands/BrandInformation/BrandResourcesList';

import '@/scss/brands/info/index.scss';

export default function BrandInfo() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { brand, loading, error } = useBrandBySlug(slug);

  const handleGoBack = () => navigate('/brands');

  return (
    <div className="brand-info-page">
      <PageTab title={brand?.brand ?? 'Brand'}>
        <Header />

        <main className="brand-info">
          <button type="button" className="brandBackBtn" onClick={handleGoBack}>
            <span aria-hidden="true">←</span> Back to Brands
          </button>

          {loading ? (
            <p className="brand-info__status">Loading brand details...</p>
          ) : error || !brand ? (
            <p className="brand-info__status">Brand not found or failed to load.</p>
          ) : (
            <article className="brand-card">
              <BrandHero brand={brand} />
              {brand.resources && <BrandResourcesList resources={brand.resources} />}
            </article>
          )}
        </main>
      </PageTab>
    </div>
  );
}