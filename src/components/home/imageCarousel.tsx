import { useEffect, useMemo } from 'react';
import type { ImageCarouselType } from '@/types/home/carousel';
import CarouselControls from '@/components/home/carouselControls';
import { Slide } from '@/components/home/slide';
import { useCarousel, useCarouselTrack } from '@/hooks/home';
import { getCarImageUrl } from '@/utils/shared/imageUrl';
import { shuffleAfterFirst } from '@/utils/shared/shuffle';

type Props = {
  project: ImageCarouselType[];
  intervalMs?: number;
  pauseOnHover?: boolean;
};

export default function ImageCarousel({ project, intervalMs = 5000, pauseOnHover = true }: Props) {
  // The first car always leads; the rest shuffle once per visit.
  const slides = useMemo(() => shuffleAfterFirst(project ?? []), [project]);
  const slidesPlus = useMemo(
    () => (slides.length > 0 ? [...slides, slides[0]] : slides),
    [slides]
  );

  const carousel = useCarousel({ length: slides.length, intervalMs, pauseOnHover });
  const { active } = carousel;
  const track = useCarouselTrack(active, slides.length);

  // Preloads only the next car, not all of them.
  useEffect(() => {
    if (slides.length <= 1) return;
    const img = new Image();
    img.src = getCarImageUrl(slides[(active + 1) % slides.length].path);
  }, [active, slides]);

  if (slides.length === 0) return null;

  return (
    <div
      id="asphalt-carousel-slides"
      className="carousel slide"
      aria-roledescription="carousel"
      aria-label="Featured cars"
      {...carousel.pauseProps}
    >
      <div className="carousel-inner">
        <div ref={track.trackRef} className="carousel-track" style={track.style}>
          {slidesPlus.map((car, i) => (
            <Slide
              key={i}
              src={getCarImageUrl(car.path)}
              name={car.name}
              href={car.slug ? `/cars/${car.slug}` : undefined}
              isActive={i === active}
              eager={i === 0}
            />
          ))}
        </div>
      </div>
      {slides.length > 1 && (
        <CarouselControls
          paused={carousel.userPaused}
          onPrev={carousel.prev}
          onNext={carousel.next}
          onToggle={carousel.togglePause}
        />
      )}
    </div>
  );
}