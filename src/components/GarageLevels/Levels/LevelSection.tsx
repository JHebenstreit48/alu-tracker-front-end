import GLFallbackCard from '@/components/GarageLevels/Levels/GLFallbackCard';
import { formatXp } from '@/utils/GarageLevels/xpFormat';
import type { GarageLevelsInterface } from '@/types/GarageLevels';

type Props = {
  level: GarageLevelsInterface;
};

export default function LevelSection({ level }: Props) {
  const { GarageLevelKey, xp, cars } = level;

  const xpText =
    GarageLevelKey <= 1 || xp === 0
      ? 'Starting level'
      : `${formatXp(xp)} XP from Level ${GarageLevelKey - 1}`;

  return (
    <section id={`garage-level-${GarageLevelKey}`} className="glLevel">
      <header className="glLevel__header">
        <h2 className="glLevel__title">Garage Level {GarageLevelKey}</h2>
        <p className="glLevel__xp">{xpText}</p>
      </header>

      {cars.length > 0 ? (
        <ul className="glLevel__cars">
          {cars.map((car, i) => (
            <li key={`${car.brand}-${car.model}-${i}`}>
              <GLFallbackCard car={car} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="glLevel__empty">No cars available.</p>
      )}
    </section>
  );
}