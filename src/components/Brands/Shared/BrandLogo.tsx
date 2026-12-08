import { useState } from 'react';
import { getImageUrl } from '@/utils/shared/imageUrl';

interface BrandLogoProps {
  logo?: string;
  name: string;
  slug: string;
  size?: 'tile' | 'large';
}

/** One word: first two letters ("Artega" → "AR"). Two+ words: first letters ("Aston Martin" → "AM"). */
const getInitials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return words
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};

/** Logo on a white area; shows initials when there is no logo or it fails to load. */
export default function BrandLogo({ logo, name, slug, size = 'tile' }: BrandLogoProps) {
  const [failed, setFailed] = useState(false);
  const url = logo ? getImageUrl(logo) : '';
  const showImage = Boolean(url) && !failed;

  return (
    <span className={`brand-logo-plate brand-logo-plate--${size}`} data-slug={slug}>
      {showImage ? (
        <img
          src={url}
          alt=""
          className="brand-list-logo"
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="brand-logo-plate__initials" aria-hidden="true">
          {getInitials(name)}
        </span>
      )}
    </span>
  );
}