import { useEffect, useMemo } from 'react';
import type { ImageCarouselType } from '@/types/home/carousel';
import CarouselControls from '@/components/home/carouselControls';
import { Slide } from '@/components/home/slide';
import { useCarousel, useCarouselTrack, useShuffledSlides } from '@/hooks/home';
import { getCarImageUrl } from '@/utils/shared/imageUrl';

type Props = {
  project: ImageCarouselType[];
  intervalMs?: number;
  pauseOnHover?: boolean;
};

export default function ImageCarousel({ project, intervalMs = 5000, pauseOnHover = true }: Props) {
  // The first car always leads; the rest get a fresh order after every full round.
  const { slides, reshuffle } = useShuffledSlides(project);
  const track = useCarouselTrack(slides.length, reshuffle);
  const carousel = useCarousel({ count: slides.length, onTick: track.next, intervalMs, pauseOnHover });
  const { active } = track;

  const slidesPlus = useMemo(
    () => (slides.length > 0 ? [...slides, slides[0]] : slides),
    [slides]
  );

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
          onPrev={() => {
            carousel.restart();
            track.prev();
          }}
          onNext={() => {
            carousel.restart();
            track.next();
          }}
          onToggle={carousel.togglePause}
        />
      )}
    </div>
  );
}