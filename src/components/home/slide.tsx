import { memo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

type SlideProps = {
  src: string;
  name: string;
  href?: string;
  isActive: boolean;
  eager?: boolean;
};

function SlideBase({ src, name, href, isActive, eager = false }: SlideProps) {
  const body: ReactNode = (
    <div className="carousel-image-box">
      <img
        src={src}
        alt={name}
        className="d-block w-100"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
      />
      <div className="carousel-caption">
        <p>{name}</p>
        {href && (
          <span className="carousel-hint" aria-hidden="true">
            View details →
          </span>
        )}
      </div>
    </div>
  );

  return (
    <div className={`carousel-item ${isActive ? 'active' : ''}`} aria-hidden={!isActive}>
      {href ? (
        <Link
          to={href}
          className="carousel-link"
          tabIndex={isActive ? 0 : -1}
          aria-label={`View ${name} details`}
        >
          {body}
        </Link>
      ) : (
        body
      )}
    </div>
  );
}

export const Slide = memo(SlideBase);