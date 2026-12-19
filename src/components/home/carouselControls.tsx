interface Props {
  paused: boolean;
  onPrev: () => void;
  onNext: () => void;
  onToggle: () => void;
}

export default function CarouselControls({ paused, onPrev, onNext, onToggle }: Props) {
  return (
    <div className="carousel-controls">
      <button type="button" className="carousel-control" onClick={onPrev} aria-label="Previous car">
        ‹
      </button>
      <button
        type="button"
        className="carousel-control"
        onClick={onToggle}
        aria-pressed={paused}
        aria-label={paused ? 'Play carousel' : 'Pause carousel'}
      >
        {paused ? '▶' : '❚❚'}
      </button>
      <button type="button" className="carousel-control" onClick={onNext} aria-label="Next car">
        ›
      </button>
    </div>
  );
}